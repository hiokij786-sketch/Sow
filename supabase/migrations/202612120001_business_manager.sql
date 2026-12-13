-- Sow Business Manager: tenant-safe foundation for the first production workspace.
-- Every business-owned row is isolated by organization_id and protected by RLS.
create extension if not exists pgcrypto;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  currency text not null default 'PKR',
  timezone text not null default 'Asia/Karachi',
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.organization_memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner','admin','manager','member','viewer')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create or replace function public.is_organization_member(target_organization_id uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.organization_memberships m
    where m.organization_id = target_organization_id and m.user_id = (select auth.uid())
  );
$$;

create or replace function public.has_organization_role(target_organization_id uuid, allowed_roles text[])
returns boolean language sql stable security definer set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.organization_memberships m
    where m.organization_id = target_organization_id and m.user_id = (select auth.uid()) and m.role = any(allowed_roles)
  );
$$;

create or replace function public.handle_new_user_business()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$
declare
  new_organization_id uuid := gen_random_uuid();
  business_name text;
  base_slug text;
  unique_slug text;
begin
  business_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'business_name'), ''), nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1) || '''s business');
  base_slug := trim(both '-' from regexp_replace(lower(business_name), '[^a-z0-9]+', '-', 'g'));
  if base_slug = '' then base_slug := 'workspace'; end if;
  unique_slug := left(base_slug, 42) || '-' || substr(replace(new_organization_id::text, '-', ''), 1, 8);
  insert into public.organizations (id, name, slug, created_by) values (new_organization_id, business_name, unique_slug, new.id);
  insert into public.organization_memberships (organization_id, user_id, role) values (new_organization_id, new.id, 'owner');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_business on auth.users;
create trigger on_auth_user_created_business after insert on auth.users
for each row execute procedure public.handle_new_user_business();

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null, email text, company text, phone text, status text not null default 'Active' check (status in ('Active','Lead','Inactive')),
  notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null, email text, phone text, address text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null, sku text, category text, stock integer not null default 0 check (stock >= 0), reorder_level integer not null default 10 check (reorder_level >= 0),
  price numeric(14,2) not null default 0 check (price >= 0), cost numeric(14,2) not null default 0 check (cost >= 0), supplier_id uuid references public.suppliers(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique (organization_id, sku)
);
create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  invoice_number text not null, customer_id uuid references public.customers(id) on delete set null, customer_name text not null,
  description text not null default '', subtotal numeric(14,2) not null default 0 check (subtotal >= 0), discount numeric(14,2) not null default 0 check (discount >= 0),
  tax numeric(14,2) not null default 0 check (tax >= 0), total numeric(14,2) not null default 0 check (total >= 0), amount_paid numeric(14,2) not null default 0 check (amount_paid >= 0),
  issue_date date not null default current_date, due_date date, status text not null default 'Pending' check (status in ('Draft','Pending','Paid','Overdue','Cancelled','Refunded')),
  payment_method text, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique (organization_id, invoice_number)
);
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  description text not null, category text not null default 'Other', amount numeric(14,2) not null check (amount > 0), expense_date date not null default current_date,
  status text not null default 'Paid' check (status in ('Paid','Pending')), payment_method text, vendor text, receipt_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.employees (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null, name text not null, email text, role text, department text,
  status text not null default 'Active' check (status in ('Active','On leave','Inactive')), salary numeric(14,2) check (salary is null or salary >= 0), joined_on date,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  title text not null, description text, assigned_to uuid references public.employees(id) on delete set null, due_date date,
  priority text not null default 'Medium' check (priority in ('High','Medium','Low')), status text not null default 'To do' check (status in ('To do','In progress','Done','Blocked')),
  created_by uuid references auth.users(id) on delete set null, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null, address text, phone text, is_active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade, branch_id uuid references public.branches(id) on delete set null,
  movement_type text not null check (movement_type in ('purchase','sale','adjustment','transfer_in','transfer_out','return')),
  quantity integer not null check (quantity <> 0), note text, created_by uuid references auth.users(id) on delete set null, created_at timestamptz not null default now()
);
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null, channel text, budget numeric(14,2) not null default 0 check (budget >= 0), spend numeric(14,2) not null default 0 check (spend >= 0),
  start_date date, end_date date, status text not null default 'Draft' check (status in ('Draft','Active','Paused','Completed')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.reminders (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  title text not null, remind_at timestamptz not null, related_customer_id uuid references public.customers(id) on delete set null,
  completed_at timestamptz, created_by uuid references auth.users(id) on delete set null, created_at timestamptz not null default now()
);
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(), organization_id uuid not null references public.organizations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null, action text not null, entity_type text not null, entity_id uuid,
  details jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
-- A compact workspace snapshot supports the first UI release. Structured tables above are the long-term source of truth for module-level workflows.
create table if not exists public.workspace_snapshots (
  organization_id uuid primary key references public.organizations(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists organization_memberships_user_idx on public.organization_memberships(user_id, organization_id);
create index if not exists customers_org_created_idx on public.customers(organization_id, created_at desc);
create index if not exists products_org_sku_idx on public.products(organization_id, sku);
create index if not exists sales_org_date_idx on public.sales(organization_id, issue_date desc);
create index if not exists expenses_org_date_idx on public.expenses(organization_id, expense_date desc);
create index if not exists tasks_org_status_idx on public.tasks(organization_id, status, due_date);
create index if not exists audit_logs_org_created_idx on public.audit_logs(organization_id, created_at desc);

alter table public.organizations enable row level security;
alter table public.organization_memberships enable row level security;
create policy "members can read their organizations" on public.organizations for select to authenticated using (public.is_organization_member(id));
create policy "owners and admins can update organizations" on public.organizations for update to authenticated using (public.has_organization_role(id, array['owner','admin'])) with check (public.has_organization_role(id, array['owner','admin']));
create policy "users can read their memberships" on public.organization_memberships for select to authenticated using (user_id = (select auth.uid()) or public.has_organization_role(organization_id, array['owner','admin','manager']));
create policy "owners and admins can manage memberships" on public.organization_memberships for all to authenticated using (public.has_organization_role(organization_id, array['owner','admin'])) with check (public.has_organization_role(organization_id, array['owner','admin']));

do $$
declare t text;
begin
  foreach t in array array['customers','suppliers','products','sales','expenses','employees','tasks','branches','stock_movements','campaigns','reminders'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "organization members can access %I" on public.%I for all to authenticated using (public.is_organization_member(organization_id)) with check (public.is_organization_member(organization_id))', t, t);
  end loop;
end $$;
alter table public.audit_logs enable row level security;
create policy "members can read audit logs" on public.audit_logs for select to authenticated using (public.is_organization_member(organization_id));
create policy "members can append audit logs" on public.audit_logs for insert to authenticated with check (public.is_organization_member(organization_id) and (actor_id is null or actor_id = (select auth.uid())));
alter table public.workspace_snapshots enable row level security;
create policy "members can read workspace snapshot" on public.workspace_snapshots for select to authenticated using (public.is_organization_member(organization_id));
create policy "members can create workspace snapshot" on public.workspace_snapshots for insert to authenticated with check (public.is_organization_member(organization_id));
create policy "members can update workspace snapshot" on public.workspace_snapshots for update to authenticated using (public.is_organization_member(organization_id)) with check (public.is_organization_member(organization_id));
