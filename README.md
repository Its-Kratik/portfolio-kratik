# Kratik Jain — AI & Data Engineer Portfolio

A 100% static, Vercel-ready developer portfolio for **Kratik Jain** (AI Engineer & Data Engineer, Jaipur, Rajasthan, India) built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **Framer Motion (`LazyMotion`)**, **Lucide React**, and **`next-themes`**.

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript, Server Components)
- **Styling:** Tailwind CSS v4 with Obsidian (`#08080A`) & Electric Cyan/Emerald palette + Dark/Light mode toggle (defaults to Dark Mode)
- **Typography:** `Inter` and `JetBrains Mono` via `next/font/google`
- **Motion:** Framer Motion with `LazyMotion` (`domAnimation`, strict mode) and `whileInView` scroll reveals
- **Icons:** Lucide React

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Resume PDF (`public/Kratik_Jain_Resume.pdf`):**
   The **"Download Resume"** buttons are wired to `/Kratik_Jain_Resume.pdf`.
   - Ensure your latest resume PDF is placed at `public/Kratik_Jain_Resume.pdf` (replacing or updating the file in `public/` whenever you revise your resume).

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run lint and production build checks:**
   ```bash
   npm run lint
   npm run build
   ```

## Deploy to Vercel

This project has zero backend dependencies and builds cleanly as a static Next.js site.

### Option 1: Vercel Dashboard (Recommended)
1. Push this repository to GitHub (`https://github.com/Its-Kratik/portfolio-kratik`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

## Project Structure

- `src/app/layout.tsx` — Root layout, Google Fonts (`Inter`, `JetBrains Mono`), SEO/OpenGraph metadata, and theme/motion providers
- `src/app/page.tsx` — Server Component assembling all portfolio sections
- `src/data/portfolio.ts` — Strongly typed resume, project, experience, skill, and credential data
- `src/components/` — Client interactive components (`navbar.tsx`, `hero-section.tsx`, `projects-section.tsx`, `experience-section.tsx`, `skills-section.tsx`, `credentials-section.tsx`, `contact-footer.tsx`)
- `public/Kratik_Jain_Resume.pdf` — Resume PDF served at `/Kratik_Jain_Resume.pdf`
