# vineeth-devops-portfolio

## Overview

A single-page portfolio for Vineeth MN, DevOps Engineer (Cloud & Linux Infrastructure). It leads with the Odoo CI/CD pipeline and production operations work, with a terminal-inspired look and dark/light mode. All content comes from the resume and LinkedIn profile.

## Tech stack

- Next.js 14 (App Router) and React 18
- Tailwind CSS 3
- TypeScript
- No API keys or environment variables needed

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build: `npm run build && npm start`.

## Customize

All text lives in **`data/content.ts`**:

- `profile`: name, title, positioning line, contact details, about text. Add your GitHub URL to `github` and a link button appears in Contact.
- `projects`: featured case studies (problem, what you built, outcome, tools).
- `experience`: roles and bullet points.
- `skills`: grouped skill lists.
- `education`: training and degree.

Styling is in `app/globals.css` and the Tailwind classes in `components/`.

## Deploy

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New Project**, import the repo, keep the detected Next.js preset, and deploy.

## Project structure

```
vineeth-devops-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx  Contact.tsx  Education.tsx  Experience.tsx
│   ├── Header.tsx  Hero.tsx  Projects.tsx  Section.tsx  Skills.tsx
├── data/
│   └── content.ts
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```
