-- Keep read access available to every member while preventing viewer accounts from changing company records.
do $$
declare t text;
begin
  foreach t in array array['customers','suppliers','products','sales','expenses','employees','tasks','branches','stock_movements','campaigns','reminders'] loop
    execute format('drop policy if exists "organization members can access %I" on public.%I', t, t);
    execute format('create policy "organization members can read %I" on public.%I for select to authenticated using (public.is_organization_member(organization_id))', t, t);
    execute format('create policy "workspace editors can manage %I" on public.%I for all to authenticated using (public.has_organization_role(organization_id, array[''owner'',''admin'',''manager'',''member''])) with check (public.has_organization_role(organization_id, array[''owner'',''admin'',''manager'',''member'']))', t, t);
  end loop;
end $$;
