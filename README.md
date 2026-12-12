# Sow Business Manager

A responsive Next.js business-management MVP built for the Sow workspace. The dashboard and CRUD flows are ready to preview in **sample mode** immediately. Configure Supabase to enable authentication and tenant-scoped cloud saves.

## Included now

- Dashboard with revenue, expense, profit, receivables, and monthly transaction charts derived from the workspace data.
- Sales/invoice, expense, customer, product/inventory, team, and task CRUD with search, edit, delete, and CSV export.
- Invoice subtotal, discount, and tax-rate calculations; the invoice print action opens a print-ready document that can be saved to PDF from the browser print dialog.
- Finance and basic reports, responsive navigation, empty/loading states, and mobile layouts.
- Supabase email/password sign-up, sign-in, password reset, organization onboarding trigger, and JSON workspace cloud persistence when environment variables are present.
- Tenant-aware schema and RLS migration at `supabase/migrations/202612120001_business_manager.sql`.
- A transparent local data-summary assistant; it is **not** an AI integration.

## Run locally

```bash
npm install
npm run dev
```

Without Supabase variables, the app opens with an illustrative sample workspace saved in this browser's local storage. Do not put real company data in sample mode.

## Enable Supabase

The migrations under `supabase/migrations/` were applied to the connected **Sow** Supabase project. They create the organization, membership, customer, supplier, product, sales, expenses, employees, tasks, branch, stock movement, campaign, reminder, audit-log, and workspace snapshot tables. RLS policies scope company-owned records to the matching organization; viewer roles are read-only, anonymous table access is revoked, and security-definer helpers use a locked search path. The sign-up trigger creates an organization and owner membership for each new account.

1. Copy `.env.example` to `.env.local`.
2. In Supabase Project Settings → API, copy the project's **publishable/anon** key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never use a `service_role` or secret key in browser code.
3. Check Supabase Auth email confirmation and add your local/Vercel site URLs to the allowed redirect URLs.
4. Restart the dev server or redeploy after setting the environment variables.
5. Create an account from the app. A new, empty company workspace will be created automatically.

The interactive first release stores its module state in the `workspace_snapshots` table, protected by RLS, while the migration also creates normalized tables for the next module-by-module data migration. Do not expose Supabase secret keys in client code.

## Deploy

Build with `npm run build`. Configure the same two public Supabase environment variables in Vercel before using sign-in and cloud data. The connected Vercel project is currently paused, so this workspace preview does not change or resume its production deployment.

## Product scope

This is a functional first release, not the entire enterprise scope from the master prompt. Payroll/attendance, branches, supplier purchasing, inventory movement workflows, team invitations/permissions UI, campaign attribution, a live AI integration, PDF/Excel report bundles, and production billing are not yet implemented. The interface identifies unavailable features rather than fabricating results. Validate tax rules with a qualified professional before relying on invoice calculations for compliance.
