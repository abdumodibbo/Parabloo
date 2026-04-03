# Parabloo

Parabloo is a React + TypeScript publishing prototype for emerging finance thinkers. It gives creators a cleaner place to write, structure, discover, and share finance ideas across topics like markets, investing, policy, business, and macroeconomics.

Live URL: [https://parabloo.vercel.app](https://parabloo.vercel.app)

## Current Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Vercel

## Main Current Features

- Home, Explore, Search, Saved, Profile, Dashboard, Activity, Preferences, Create, and Onboarding flows
- Real client-side routing for posts, topics, authors, search, activity, dashboard, and profile views
- Create, edit, delete, and autosave draft support for the current user's posts
- Post comments with local persistence
- Topic pages and author pages for content discovery
- Personalized discovery based on selected interests
- Follow/unfollow for topics and authors, including a Following view
- Activity feed with unread tracking and notification badge
- Featured posts on Home and trending posts on Explore
- Copy-link sharing for post pages and post cards
- Deployment-ready Vercel setup for SPA deep links

## Local Persistence

The current version is frontend-only and uses `localStorage` for persistence. That includes data such as:

- posts
- saved posts
- likes
- selected interests
- draft autosaves
- comments
- follows
- activity feed and unread state

Because of that, data is stored per browser/device and is not shared across users yet.

## Run Locally

From this project folder:

```powershell
npm install
npm run dev
```

Then open the local URL Vite prints in the terminal, typically:

```text
http://127.0.0.1:5173/
```

## Production Build

To build the app for production:

```powershell
npm run build
```

To preview the production build locally:

```powershell
npm run preview
```

## Main Routes

- `/`
- `/explore`
- `/search`
- `/saved`
- `/profile`
- `/dashboard`
- `/activity`
- `/preferences`
- `/create`
- `/post/:id`
- `/topic/:slug`
- `/author/:username`
- `/onboarding`

## Deployment Notes

- The app is configured for Vercel deployment.
- `vercel.json` includes a rewrite so client-side routes continue to work on refresh and direct URL visits.
- The app is currently deployed at [https://parabloo.vercel.app](https://parabloo.vercel.app).
