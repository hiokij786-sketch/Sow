-- Keep the snapshot's original writer-role policies as the single source of truth.
drop policy if exists "workspace writers can create snapshot" on public.workspace_snapshots;
drop policy if exists "workspace writers can update snapshot" on public.workspace_snapshots;
