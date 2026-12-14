This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Supabase waitlist setup

The launch notification form writes directly from the browser to `public.waitlist_signups` using the Supabase anon key. The key is public by design; the migration limits the `anon` role to inserting the email column and enables RLS with an insert-only policy. It grants no read, update, or delete access.

1. Run `supabase/migrations/20261213000000_create_waitlist_signups.sql` in the Supabase SQL Editor.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the Supabase project settings. The anon key is safe to expose; never put a service-role or secret key in a `NEXT_PUBLIC_` variable.
3. Add the same two environment variables to the deployment environment and rebuild the site.

RLS and the database constraints restrict what a client can write, and the Supabase client sends values as data rather than executable SQL. Direct anonymous inserts can still be automated or spammed; add a CAPTCHA or server-side rate limiting if that becomes a concern.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
