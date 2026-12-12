-- Tables created by Supabase SQL migrations may inherit broad API grants. Remove TRUNCATE and anonymous access;
-- restore only the DML permissions needed by the authenticated app. RLS remains the row-level boundary.
revoke all on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;

grant select, update on public.organizations to authenticated;
grant select, insert, update, delete on public.organization_memberships to authenticated;
grant select, insert, update, delete on public.customers, public.suppliers, public.products, public.sales, public.expenses,
  public.employees, public.tasks, public.branches, public.stock_movements, public.campaigns, public.reminders to authenticated;
grant select, insert on public.audit_logs to authenticated;
grant select, insert, update on public.workspace_snapshots to authenticated;
