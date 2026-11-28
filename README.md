# The City of Talents: Learning Platform

Online learning platform for **The City of Talents**, Awo Jesu Estate, Off Arapaja Road, Odo Ona Kekere, Ibadan, Oyo State, Nigeria.

Built with Vite, React, TypeScript, Tailwind CSS, Framer Motion, React Router and Supabase.

## Features
Landing page, sign up / sign in / sign out, student dashboard, course catalogue, course details, video lesson player, progress tracking, quizzes, assignments, printable certificates and student profiles.

## Run locally
```bash
npm install
npm run dev        # development
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Supabase (accounts and progress)
1. Create a project at supabase.com.
2. In the SQL editor, run `supabase/schema.sql`.
3. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Project Settings > API). On Vercel, add the same two variables under Settings > Environment Variables.

Without these variables the site runs in **preview mode**: accounts and progress are stored in the browser (localStorage) so every page can be tried.

## Adding real courses
All course content lives in one file: `src/data/courses.ts`. Replace the three sample courses with real ones (lessons, video files or links, quiz questions, assignment brief). Put videos in `public/video/` and photos in `public/img/`.

## Deploy
Static site. `vercel.json` already contains the single-page-app rewrite. Build command `npm run build`, output directory `dist`.

## Photos
All photos in `public/img/` come from The City of Talents' own photo folder. The three sample lesson videos in `public/video/` are slideshows made from those photos.
