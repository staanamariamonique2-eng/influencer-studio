# Muse — Influencer Studio

A responsive creator workspace built with Next.js App Router, React, TypeScript, and Lucide icons.

## Features

- Creator overview with demo follower, engagement, reach, and earnings metrics
- Content planner with upcoming posts and status labels
- Brand partnership tracker with campaign values and due dates
- Analytics snapshot and creator insights
- Creative concept composer with local demo interaction
- Responsive sidebar and mobile layout

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Import this GitHub repository in Vercel.
2. Select the Next.js framework preset (auto-detected).
3. Use the repository root as the Root Directory.
4. Keep the build command as `next build` (or the detected default).
5. No environment variables are required for the demo experience.

## Important implementation notes

- The displayed creator metrics, campaigns, and scheduled posts are sample data for the starter UI. They are not connected to social network APIs or real payments.
- The creative composer currently saves its result only in local component state. Connect an AI provider through a server-side route before enabling real generation.
- Never expose API keys in client components. Store secrets in Vercel Environment Variables and access them only from server-side code.
- Before production use, add authentication, a persistent database, server-side authorization, and validated integrations for social platform data.
