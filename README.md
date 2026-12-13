# Sow Business Manager

A responsive Next.js business-management MVP for the Sow workspace. The dashboard and CRUD flows can be previewed in **sample mode**. Configure Supabase to enable authentication and tenant-scoped cloud saves.

## Included

- Dashboard with revenue, expense, profit, receivables, and monthly transaction charts derived from workspace data.
- Sales/invoice, expense, customer, product/inventory, team, and task CRUD with search, edit, delete, and CSV export.
- Invoice subtotal, discount, and tax-rate calculations; the print action opens a print-ready document that can be saved as PDF from the browser print dialog.
- Finance and basic reports, responsive navigation, empty/loading states, and mobile layouts.
- Supabase email/password sign-up, sign-in, password reset, organization onboarding, and JSON workspace cloud persistence when environment variables are present.
- Tenant-aware schema and row-level security policies in the ordered migrations under `supabase/migrations/`.
- A transparent local data-summary assistant; this is **not** an AI integration.
- A public marketing site with global SEO metadata, feature and educational pages, sitemap/robots, branded icons, structured data, and a branded 404. Workspace and sign-in pages are no-indexed.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Without Supabase variables, development mode opens an illustrative sample workspace saved in this browser's local storage. Do not put real company data in sample mode. A production build without Supabase configuration does not fabricate cloud saves and instead shows setup guidance.

## Enable Supabase

The migrations under `supabase/migrations/` have been applied to the existing **Sow** Supabase project (`pomzyhderuitipjdtnkr`). They create organization, membership, business data, and workspace snapshot tables, with RLS policies that scope company-owned records to the matching organization. Viewer access is read-only and security-definer helpers use a locked search path. The sign-up trigger creates an organization and owner membership for each new account.

1. In Supabase Project Settings → API, copy the project's URL and **publishable/anon** key into `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (see `.env.example`).
2. Check Supabase Auth email confirmation and add local/Vercel site URLs to the allowed redirect URLs.
3. Restart the dev server or redeploy after setting environment variables.
4. Create an account in the app to create a company workspace.

Never put a `service_role` or secret key in a `NEXT_PUBLIC_*` variable, browser code, or Git. Current app features do not upload user files to Supabase Storage, so no Storage secret is required.

## Reset a forgotten password

On the sign-in screen, choose **Forgot password?**, enter the account email, and select **Send reset link**. Open the email link; Sow will show the new-password form, then confirm the successful update before returning to your workspace. The link is sent back to the current site origin, which must be included in the Supabase Auth redirect allow list.

The connected Supabase project currently has no custom SMTP host configured. If reset emails do not arrive for your account, configure an email provider under Supabase Auth email/SMTP settings and keep its credentials in Supabase only (not in the app or Git). Check spam and junk folders too.

The interactive first release stores module state in the RLS-protected `workspace_snapshots` table; the migrations also create normalized tables for the planned module-by-module data migration. Do not treat sample mode as proof of cloud CRUD behavior; verify with a test Supabase account before customer use.

## SEO and public routes

`NEXT_PUBLIC_SITE_URL` is the canonical site origin used for global metadata, structured data, `robots.txt`, and `sitemap.xml`. It defaults to `https://sowtools.vercel.app` and is documented in `.env.example`. The sitemap lists only public marketing, feature, and guide pages; the sign-in/workspace routes are no-indexed. A former regional marketing URL permanently redirects to the homepage and is not in the sitemap.

The repository contains a Google Search Console verification meta value, but no Search Console account was accessed and verification/indexing has not been confirmed. The site owner should verify the property, submit `https://sowtools.vercel.app/sitemap.xml`, and request indexing for the key public URLs. The supplemental `/llms.txt` describes product scope and routes; it does not guarantee search or AI citations.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
# or all three:
npm run check
```

There is no automated browser-test suite in this repository yet.

## Existing Vercel project

The existing Vercel project is **sow**, linked to this GitHub repository and using Next.js, `npm install`, and `npm run build`. The project is active and has public Supabase URL/publishable-key environment variables configured. Git-triggered deployments are currently disabled in project settings; future pushes will not automatically deploy until the Vercel project owner enables them. Deployments can still be started manually from the existing project.

## Product scope

This is a functional first release, not the complete enterprise scope. Payroll/attendance, supplier purchasing, branch operations, inventory movement workflows, campaign attribution, live AI integration, PDF/Excel report bundles, and production billing are not included. The interface identifies unavailable features rather than fabricating results. Validate applicable tax and compliance rules with a qualified professional before relying on invoice calculations for statutory reporting.
