# Harold & Crew

**Regain your rhythm.** Harold & Crew is a wellness companion web app. Harold, a soft little lion, quietly notices your patterns in sleep, energy and movement, reflects them back in simple human language instead of charts, and suggests small, real-world steps and community activities that fit how you are doing.

**Live app:** [haroldandcrew-app-sigma.vercel.app](https://haroldandcrew-app-sigma.vercel.app)

![Landing page](docs/design-references/01-landing.png)

## What it does

- **Archetype assessment.** A short onboarding quiz places you in one of six archetypes (for example "running on fumes" or "the night owl"), so suggestions start from where you actually are.
- **Gentle pattern reflections.** Your patterns become short reflections and moods, not dashboards and numbers.
- **AI coach.** Chat with Harold, a warm, non-judgmental coach that gives one small, doable step at a time and points to professionals for anything medical or heavy.
- **Goals and progress.** Set priorities, check in, and see how things are moving over time.
- **Real-world community.** Harold suggests 2 to 4 group activities nearby, such as run clubs or walks, instead of keeping you on a screen.
- **Health connection flow.** A step-by-step flow for connecting health apps (simulated permissions in this prototype).
- **Works on any screen.** A full website on desktop and a phone layout on mobile, following the real screen size.

## Screenshots

| Onboarding question | Archetype reveal | Hub |
| --- | --- | --- |
| ![Question](docs/design-references/02-question-mornings.png) | ![Archetype](docs/design-references/09-archetype-reveal.png) | ![Hub](docs/design-references/10-hub.png) |

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19, written in TypeScript
- Tailwind CSS 4 and Framer Motion for the interface and animations
- [Supabase](https://supabase.com) for authentication and the PostgreSQL database
- Anthropic API for the Harold AI coach
- Deployed on [Vercel](https://vercel.com)

## Project structure

```
src/app/          Pages (landing, onboarding, hub, coach, goals, settings) and API routes
src/components/   Shared UI components
src/lib/          Supabase clients, coach prompt, mascot registry
public/mascots/   Harold and crew character illustrations
supabase/         Database schema and migrations
docs/             Design references and screenshots
PRD.md            Product requirements document
```

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/iamnikhil7/Harold-and-Crew.git
cd Harold-and-Crew
npm install
```

Create a file named `.env.local` in the project folder with your own keys:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
ANTHROPIC_API_KEY=your-anthropic-api-key
```

Set up the database by running `supabase/schema.sql` and the files in `supabase/migrations/` in your Supabase project's SQL editor. Then start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page, onboarding and most screens work without keys; sign-in, saved data and the AI coach need them.

## Deploy

Import the repository into Vercel, add the same environment variables in the project settings, and deploy. Vercel builds it automatically on every push to `main`.

## Status

This is a working prototype. Health data connections are simulated, and the community activity suggestions use sample data unless event API keys are added.
