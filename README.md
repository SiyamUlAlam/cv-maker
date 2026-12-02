# UFTB CV Maker (React + Supabase)

## Setup
1. Create a project at supabase.com. In the SQL editor, run `supabase/schema.sql`.
2. In Authentication, keep email sign-up on (anyone can register). Set your site URL under URL Configuration once deployed.
3. Copy `.env.example` to `.env` and paste your project URL and **anon** key (never the service-role key).
4. `npm install` then `npm run dev`.
5. Download the logo from uftb.ac.bd and save it as `public/uftb-logo.png`. Set `--brand` and `--brand-dark` at the top of `src/styles.css` to the official colors.

## Add a CV format
Add an entry to `TEMPLATES` in `src/cvSchema.js` and a `.t-<id>` style block in `src/styles.css`.

## Deploy
Vercel or Netlify: build command `npm run build`, output `dist`, and set the two env vars.
