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

## Database (Supabase)

Journal posts, availability and booking requests live in a Supabase Postgres database, reached only from the server through `DATABASE_URL`. Use the **transaction pooler** connection string (port 6543) from the project's Connect dialog.

The website signs in as `homehouse_app`, which can only read and write the site's tables. Migrations need the project's `postgres` login:

```bash
DATABASE_URL=... npm run db:migrate
```

To bring the content over from the old Neon database, run this once after migrating:

```bash
OLD_DATABASE_URL=... DATABASE_URL=... npm run db:copy
```

## Taking the site offline

Set `SITE_OFFLINE=1` for Production in Vercel and redeploy: every page, the API and the studio return a 503 holding page. Remove it and redeploy to bring the site back.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
