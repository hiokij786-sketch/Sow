-- Secure, email-bound invitations and membership administration for workspace owners/admins.
create table if not exists public.organization_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  email text not null,
  role text not null check (role in ('admin','manager','member','viewer')),
  token_hash text not null unique,
  invited_by uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null default (now() + interval '7 days'),
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists organization_invitations_org_idx on public.organization_invitations(organization_id, created_at desc);
alter table public.organization_invitations enable row level security;
revoke all on public.organization_invitations from anon, authenticated;

create or replace function public.list_organization_access(target_organization_id uuid)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare result jsonb;
begin
  if not public.has_organization_role(target_organization_id, array['owner','admin','manager']) then
    raise exception 'You do not have permission to manage or view team access.';
  end if;
  select jsonb_build_object(
    'members', coalesce((select jsonb_agg(jsonb_build_object('user_id', m.user_id, 'email', u.email, 'role', m.role, 'created_at', m.created_at) order by case m.role when 'owner' then 1 when 'admin' then 2 when 'manager' then 3 when 'member' then 4 else 5 end, u.email)
      from public.organization_memberships m left join auth.users u on u.id = m.user_id where m.organization_id = target_organization_id), '[]'::jsonb),
    'invitations', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'email', i.email, 'role', i.role, 'expires_at', i.expires_at) order by i.created_at desc)
      from public.organization_invitations i where i.organization_id = target_organization_id and i.accepted_at is null and i.expires_at > now()), '[]'::jsonb)
  ) into result;
  return result;
end;
$$;

create or replace function public.create_organization_invitation(target_organization_id uuid, invite_email text, invite_role text, invite_token_hash text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  invitation_id uuid;
  requester_role text;
begin
  select m.role into requester_role from public.organization_memberships m where m.organization_id = target_organization_id and m.user_id = (select auth.uid());
  if coalesce(requester_role,'') not in ('owner','admin') then raise exception 'Only workspace owners and admins can invite teammates.'; end if;
  if invite_role not in ('admin','manager','member','viewer') then raise exception 'Choose a valid access role.'; end if;
  if invite_role = 'admin' and requester_role <> 'owner' then raise exception 'Only the workspace owner can invite an admin.'; end if;
  if length(trim(invite_email)) < 5 or position('@' in invite_email) < 2 or length(invite_token_hash) <> 64 then raise exception 'Enter a valid email and invitation token.'; end if;
  if exists (select 1 from public.organization_memberships m join auth.users u on u.id = m.user_id where m.organization_id = target_organization_id and lower(u.email) = lower(trim(invite_email))) then
    raise exception 'This person already has workspace access.';
  end if;
  delete from public.organization_invitations i where i.organization_id = target_organization_id and lower(i.email) = lower(trim(invite_email)) and i.accepted_at is null;
  insert into public.organization_invitations(organization_id,email,role,token_hash,invited_by)
    values (target_organization_id,lower(trim(invite_email)),invite_role,invite_token_hash,(select auth.uid())) returning id into invitation_id;
  return invitation_id;
end;
$$;

create or replace function public.revoke_organization_invitation(target_invitation_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare invitation_org uuid;
begin
  select i.organization_id into invitation_org from public.organization_invitations i where i.id = target_invitation_id;
  if invitation_org is null or not public.has_organization_role(invitation_org, array['owner','admin']) then raise exception 'Invitation not found or you do not have permission.'; end if;
  delete from public.organization_invitations where id = target_invitation_id;
end;
$$;

create or replace function public.update_organization_member_role(target_organization_id uuid, target_user_id uuid, requested_role text)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  requester_role text;
  target_role text;
begin
  select m.role into requester_role from public.organization_memberships m where m.organization_id = target_organization_id and m.user_id = (select auth.uid());
  select m.role into target_role from public.organization_memberships m where m.organization_id = target_organization_id and m.user_id = target_user_id;
  if requester_role not in ('owner','admin') or target_role is null then raise exception 'You do not have permission to change this member.'; end if;
  if target_role = 'owner' or target_user_id = (select auth.uid()) then raise exception 'The owner and your own access cannot be changed here.'; end if;
  if requested_role not in ('admin','manager','member','viewer') then raise exception 'Choose a valid role.'; end if;
  if (target_role = 'admin' or requested_role = 'admin') and requester_role <> 'owner' then raise exception 'Only the owner can change admin access.'; end if;
  update public.organization_memberships set role = requested_role where organization_id = target_organization_id and user_id = target_user_id;
end;
$$;

create or replace function public.remove_organization_member(target_organization_id uuid, target_user_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  requester_role text;
  target_role text;
begin
  select m.role into requester_role from public.organization_memberships m where m.organization_id = target_organization_id and m.user_id = (select auth.uid());
  select m.role into target_role from public.organization_memberships m where m.organization_id = target_organization_id and m.user_id = target_user_id;
  if requester_role not in ('owner','admin') or target_role is null then raise exception 'You do not have permission to remove this member.'; end if;
  if target_role = 'owner' or target_user_id = (select auth.uid()) then raise exception 'The owner and your own access cannot be removed here.'; end if;
  if target_role = 'admin' and requester_role <> 'owner' then raise exception 'Only the owner can remove an admin.'; end if;
  delete from public.organization_memberships where organization_id = target_organization_id and user_id = target_user_id;
end;
$$;

create or replace function public.accept_organization_invitation(invite_token_hash text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  invitation public.organization_invitations%rowtype;
  current_email text;
begin
  current_email := lower(coalesce((select auth.jwt() ->> 'email'),''));
  if (select auth.uid()) is null then raise exception 'Sign in with the invited email address first.'; end if;
  select * into invitation from public.organization_invitations i where i.token_hash = invite_token_hash and i.accepted_at is null and i.expires_at > now() for update;
  if invitation.id is null then raise exception 'This invitation is invalid, expired, or already used.'; end if;
  if lower(invitation.email) <> current_email then raise exception 'Sign in using the email address this invitation was sent to.'; end if;
  insert into public.organization_memberships(organization_id,user_id,role) values (invitation.organization_id,(select auth.uid()),invitation.role) on conflict (organization_id,user_id) do nothing;
  update public.organization_invitations set accepted_at = now() where id = invitation.id;
  return invitation.organization_id;
end;
$$;

revoke all on function public.list_organization_access(uuid) from public, anon;
revoke all on function public.create_organization_invitation(uuid,text,text,text) from public, anon;
revoke all on function public.revoke_organization_invitation(uuid) from public, anon;
revoke all on function public.update_organization_member_role(uuid,uuid,text) from public, anon;
revoke all on function public.remove_organization_member(uuid,uuid) from public, anon;
revoke all on function public.accept_organization_invitation(text) from public, anon;
grant execute on function public.list_organization_access(uuid) to authenticated;
grant execute on function public.create_organization_invitation(uuid,text,text,text) to authenticated;
grant execute on function public.revoke_organization_invitation(uuid) to authenticated;
grant execute on function public.update_organization_member_role(uuid,uuid,text) to authenticated;
grant execute on function public.remove_organization_member(uuid,uuid) to authenticated;
grant execute on function public.accept_organization_invitation(text) to authenticated;
