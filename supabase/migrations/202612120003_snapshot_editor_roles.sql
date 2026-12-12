-- Workspace snapshots may be read by all members, but only non-viewer roles can create or update them.
drop policy if exists "members can create workspace snapshot" on public.workspace_snapshots;
drop policy if exists "members can update workspace snapshot" on public.workspace_snapshots;
create policy "workspace editors can create snapshot" on public.workspace_snapshots for insert to authenticated
with check (public.has_organization_role(organization_id, array['owner','admin','manager','member']));
create policy "workspace editors can update snapshot" on public.workspace_snapshots for update to authenticated
using (public.has_organization_role(organization_id, array['owner','admin','manager','member']))
with check (public.has_organization_role(organization_id, array['owner','admin','manager','member']));
