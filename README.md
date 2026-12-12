# Sow Business Manager

A responsive SaaS workspace for small businesses, built with Next.js and Supabase. The production app uses Supabase Auth and organization-scoped data access; the local sample workspace is explicitly illustrative and is not used as a production data fallback.

## Current features

- Overview dashboard with revenue, expenses, profit, receivables, and monthly charts.
- Sales and invoices with subtotal, discount, tax calculation, print view, and optional inventory linkage. Linked invoice quantities decrement stock and edits/deletes reconcile it.
- Customers, inventory/products, expenses, team records, and tasks with create/edit/delete, search, and CSV export.
- Finance and reports views, full-workspace JSON backup, mobile navigation, and white/black/orange branding.
- Supabase email/password sign-up, sign-in, password reset, organization onboarding, tenant membership, role management, email-bound invitations, and RLS-protected workspace persistence.
- Read-only `viewer` membership policies and secure SQL functions for team access.
- SEO metadata, canonical URL, Open Graph/Twitter cards, JSON-LD software metadata, a web manifest, robots rules, sitemap, app icons, and a branded 404 page. Google Search Console is intentionally not connected or verified.

## Requirements and local setup

- Node.js 20.9+ (Node 24 is used by the current Vercel project)
- npm

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app can be opened without Supabase environment variables in **development** using a clearly labeled, local illustrative sample workspace. Production does not silently fall back to sample data; when Supabase is not configured, it shows a setup checklist instead.

## Environment variables

`.env.example` documents the public values:

- `NEXT_PUBLIC_SUPABASE_URL`: the existing Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: the Supabase publishable/anon key. This is designed for client use when protected by RLS.
- `NEXT_PUBLIC_SITE_URL`: canonical public website origin, currently `https://sowtools.vercel.app`.

Never put a Supabase `service_role`/secret key in a `NEXT_PUBLIC_*` variable, browser code, or Git. Current app features do not upload user files to Supabase Storage, so no Storage bucket or Storage secret is required.

## Supabase schema and migrations

The migration history is tracked under `supabase/migrations/`. It creates organization and membership tables, the structured business tables, workspace snapshots, row-level policies, secure invitations, and role-aware access functions. The current app persists its interactive module state as a tenant-scoped `workspace_snapshots` record; structured tables are present for the staged module-by-module migration from snapshots to paginated table workflows.

These migrations have been applied to the existing Supabase project **Sow** (`pomzyhderuitipjdtnkr`). Auth, database, and REST health were verified as healthy. For a separate environment, apply the ordered migration files using the Supabase CLI or migration tooling before enabling production sign-in.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
# or all three:
npm run check
```

There is no automated browser-test suite in this repository yet. Do not treat the illustrative sample data as proof of cloud CRUD behavior; verify cloud features using a test Supabase account before customer use.

## Existing Vercel project

The existing Vercel project is **sow**, using the repository root, the Next.js framework, `npm install`, and `npm run build`. Public Supabase environment references are configured in the Vercel project. Deployments have been created from this existing GitHub repository and branch; the current project setting has automatic Git-triggered deployments disabled, so a Vercel project owner must enable Git deployments for future pushes to deploy without a manual trigger.

## Scope notes

The current app is an early SaaS release, not a complete enterprise suite. Payroll/attendance, supplier purchasing workflows, branch inventory operations, campaign attribution, payment/billing integration, and conversion of all snapshot-based modules to paginated structured-table queries are not included. The app does not fabricate cloud API results when the backend is unavailable. Validate applicable tax and compliance rules with a qualified professional before relying on invoices for statutory reporting.
