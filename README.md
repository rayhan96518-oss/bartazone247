# BartaZone 247 — Source Code Starter

A Bengali-first Bangladesh news portal starter built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Included
- Responsive editorial-style homepage inspired by the supplied reference (not a copy).
- Bangladesh-focused Bengali navigation and automatically updating Dhaka date/time.
- Responsive advertisement placeholders.
- Supabase authentication login page and protected admin dashboard.
- News list and a basic article creation form.
- Database schema with Owner/Editor roles and server-enforced delete restrictions.
- Comments, comment reports, ad placements and breaking-news tables.

## Requirements
- Node.js 20.9+
- A Supabase project
- npm

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and anon key.
3. In Supabase SQL Editor, run `supabase/schema.sql`.
4. In Supabase Authentication, create your first user (your owner account).
5. In Supabase SQL Editor, run the owner bootstrap statement shown at the end of `supabase/schema.sql`, replacing the email with your actual login email.
6. Start:
   ```bash
   npm run dev
   ```
7. Open http://localhost:3000 and http://localhost:3000/login.

## Important first setup
The SQL schema enables Row Level Security (RLS). Do not disable RLS to make the app appear to work. Create the initial Auth user first, then promote that user to `owner` using the bootstrap SQL.

## Production deployment
- Push the project to a private GitHub repository.
- Deploy to Vercel or another Node-compatible host.
- Add the same environment variables in the hosting dashboard.
- Configure Supabase Auth Site URL and redirect URLs for your production domain.
- Enable database backups and review RLS policies before inviting editors.
- Configure a custom domain and HTTPS.

## Security notes
- Article deletion is restricted to the owner in PostgreSQL RLS and trigger logic.
- Editors can insert articles and update only their own articles.
- Published article editing is owner-only in this starter.
- Editors may reply to comments but cannot moderate or delete comments.
- Ad code is stored as data. Do not render arbitrary script strings with `dangerouslySetInnerHTML` without a trusted, reviewed server-side allowlist and isolated placement component.
- Never put Supabase service-role keys in browser code.
- Add CAPTCHA/rate limiting before enabling public comments in production.

## Current scope / next implementation work
This is a working project foundation, not a fully audited production newsroom CMS. The first release includes the homepage, authentication foundation, basic admin metrics, article listing and creation, and public article detail pages. Further modules to complete include secure image upload UI, full article editor, breaking-news management, comment moderation UI, ad code rendering/activation, role-management server actions, public article detail pages, pagination, analytics integration, sitemap and automated tests.

## Fonts
The design uses Hind Siliguri and falls back to Noto Sans Bengali / sans-serif. For production, consider self-hosting licensed font files for performance and reliability.
