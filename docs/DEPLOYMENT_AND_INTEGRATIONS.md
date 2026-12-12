# Sow deployment and integration notes

## Current architecture

Sow is a frontend-only Next.js application. Image processing runs in the visitor's browser with the Canvas API. No image files are uploaded to a server, and there is currently no authentication, database, or Supabase client.

## Vercel deployment

1. Import the GitHub repository `hiokij786-sketch/Sow` into Vercel.
2. Keep the framework preset as Next.js and the root directory as `./`.
3. Use the default build command (`next build`) and output settings.
4. After the first deployment, set `NEXT_PUBLIC_SITE_URL` to the canonical production URL in Vercel Project Settings → Environment Variables, then redeploy.

Vercel's GitHub login connection must be configured on the Vercel account before importing the repository if Git linking is unavailable.

## Google Search setup (after the production URL exists)

1. Set `NEXT_PUBLIC_SITE_URL` to the production URL and redeploy.
2. Open `/robots.txt` and `/sitemap.xml` on the live site and confirm they use the production hostname.
3. Add the site as a Domain property in Google Search Console and complete Google's ownership verification.
4. Submit the sitemap URL: `https://YOUR-PRODUCTION-DOMAIN/sitemap.xml`.
5. Request indexing for the homepage. Indexing and rankings are controlled by Google and are not guaranteed.

## Future Supabase integration (not connected)

When the product genuinely needs accounts, saved projects, preferences, or user-owned records:

1. Create a Supabase project and copy its Project URL and publishable/anon key.
2. Add them to Vercel Environment Variables using the names in `.env.example`.
3. Install the current `@supabase/supabase-js` package and create a browser client in a dedicated `lib/supabase` module.
4. If authentication or server-side user data is added, implement server-side session handling and Row Level Security (RLS) policies before storing user data.
5. Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or browser code.

No Supabase package, credentials, project, tables, or connection are added by this preparation commit.
