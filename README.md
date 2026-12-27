# Safiya Sulthana — Portfolio

A responsive personal portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this project and open a terminal in the project folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Before publishing

Open `src/App.jsx` and update the `PROFILE` object near the top:
- `email`
- `linkedin`
- `github`
- `resume`

Add your PDF resume to `public/Safiya-Resume.pdf` (or change the `resume` path).

Review the project links:
- SmartBuildX currently links to the supplied live project URL.
- Replace the SmartVote Hub `github` placeholder with its repository.
- Verdant links to the supplied GitHub repository; add its live demo URL if available.

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.
