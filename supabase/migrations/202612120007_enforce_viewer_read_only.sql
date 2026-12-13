-- Viewers may read the workspace snapshot and append no operational records. Keep the saved app state immutable for viewers.
drop policy if exists "members can create workspace snapshot" on public.workspace_snapshots;
drop policy if exists "members can update workspace snapshot" on public.workspace_snapshots;
create policy "workspace writers can create snapshot" on public.workspace_snapshots for insert to authenticated with check (public.has_organization_role(organization_id, array['owner','admin','manager','member']));
create policy "workspace writers can update snapshot" on public.workspace_snapshots for update to authenticated using (public.has_organization_role(organization_id, array['owner','admin','manager','member'])) with check (public.has_organization_role(organization_id, array['owner','admin','manager','member']));

drop policy if exists "members can append audit logs" on public.audit_logs;
create policy "workspace writers can append audit logs" on public.audit_logs for insert to authenticated with check (public.has_organization_role(organization_id, array['owner','admin','manager','member']) and (actor_id is null or actor_id = (select auth.uid())));
