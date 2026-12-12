-- Admin-only SaaS overview. Exposes signup emails and business names only to the
-- explicitly authorized admin account. Password hashes and secrets are never returned.
create or replace function public.get_sow_admin_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
begin
  if auth.uid() is null or lower(coalesce(auth.jwt() ->> 'email', '')) <> 'hassuu789@gmail.com' then
    raise exception using errcode = '42501', message = 'You are not authorized to view the Sow admin overview.';
  end if;

  select jsonb_build_object(
    'registered_users', (select count(*) from auth.users),
    'businesses', (select count(*) from public.organizations),
    'accounts', coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'user_id', u.id,
          'email', u.email,
          'full_name', nullif(u.raw_user_meta_data ->> 'full_name', ''),
          'registered_at', u.created_at,
          'businesses', coalesce((
            select jsonb_agg(jsonb_build_object('name', o.name) order by o.created_at)
            from public.organizations o
            where o.created_by = u.id
          ), '[]'::jsonb)
        ) order by u.created_at desc
      )
      from auth.users u
    ), '[]'::jsonb)
  ) into result;

  return result;
end;
$$;

revoke all on function public.get_sow_admin_overview() from public, anon;
grant execute on function public.get_sow_admin_overview() to authenticated;
