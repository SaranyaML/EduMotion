# EduMotion

Exam preparation for JNTUK R23 supplementary exams: Linear Algebra & Calculus (LA&C) and Introduction to Programming (C).
React + Vite, no backend: all progress is stored in the browser (localStorage). Use **Settings → Export backup** to move it to another device.

## Run on your computer

Requires Node.js 20.19 or newer.

```
npm install
npm run dev
```

Open http://localhost:5173. Phones on the same Wi-Fi can open the "Network" address that Vite prints.

## Production build

```
npm run build
npm run preview
```

`npm run preview` serves the built site from `dist/` at http://localhost:4173.

## Deploy to Vercel

`vercel.json` already sets the build command (`npm run build`), the output folder (`dist`) and the rewrite that lets
links such as `/learn/lac-1-1` open directly.

**Option A: from GitHub**
1. Put this folder in a GitHub repository (`node_modules` and `dist` are already ignored).
2. On vercel.com choose **Add New → Project**, import the repository, keep the detected Vite settings, then press **Deploy**.

**Option B: from this computer**
```
npx vercel
npx vercel --prod
```
The first command asks you to log in and link the project, then creates a preview deployment. The second one publishes the site.

## Optional teacher video

The Animated Learning Studio uses `public/images/teacher.png`. If you add your own video at `public/videos/teacher.mp4`,
the studio shows it automatically.

## Academic note

The topic lists follow published secondary copies of the R23 syllabus and are marked **provisional** in the app until they
are checked against the official JNTUK syllabus. Practice questions are EduMotion's own, not official JNTUK papers. The C Lab
does not compile code: the outputs it shows were traced by hand and are labelled as simulated.
