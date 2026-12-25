# AGENTS.md

## Project Overview

Personal portfolio website for Sacha AMARA — Full-Stack Java/React & DevOps developer.
Single-page app deployed on Vercel at `https://my-portfolio-new-zeta-six.vercel.app` (set in `src/lib/site.ts`).

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4** with CSS custom properties for theming
- **Framer Motion** for the frame loop of the hero’s traffic and of the game
- **Lucide React** for icons
- **Vercel Analytics** for tracking

## Project Structure

```
src/
├── app/           # Next.js App Router (layout, page, globals.css, SEO files)
├── components/    # All React components (one per file, PascalCase)
├── data/          # Typed data objects (resume.ts, ringRoad.ts, and the game's: drivingTest.ts, paris.ts)
├── i18n/          # Custom i18n (LocaleProvider + translations)
└── lib/           # Site address, metadata, dates, preferences, traffic simulation
    └── drive/     # The game: rules (course.ts, drive.ts, result.ts), drawing (scene.ts and what it uses), sound
public/            # CV files (PDF)
scripts/           # check-road.mjs: proves that the game can be won
```

## Build & Dev Commands

```bash
npm run dev        # Start dev server (http://localhost:3000)
npm run build      # Production build — run this to verify changes compile
npm run start      # Run production server locally
npm run lint       # Run ESLint (Next.js core-web-vitals + TypeScript rules)
npm run check:road # Prove that the game can still be won, after a change to a road or to a job's technologies
```

Always run `npm run build` before considering work done — it catches type errors and build issues that `dev` mode doesn't.

## Code Style Guidelines

### Imports

- Always use absolute imports with the `@/` alias (e.g. `@/components/Header`). Never use relative imports.
- Group order: React/Next.js → external libraries (framer-motion, lucide-react) → internal modules (`@/data`, `@/i18n`, `@/lib`, `@/components`)

### Components

- One component per file, default export, PascalCase filename
- `"use client"` directive required on all components that use hooks, event handlers, or browser APIs
- Props typed with an interface declared above the component in the same file
- Semantic HTML tags: `<section>`, `<nav>`, `<header>`, `<main>`, `<footer>`
- Section containers follow this pattern:
  ```tsx
  <section id="section-name" className="px-4 py-24 sm:px-6 lg:px-12">
    <div className="mx-auto max-w-6xl">
      {/* content */}
    </div>
  </section>
  ```

### Styling

- Tailwind utility classes only — no custom CSS classes in components
- Theme colors via semantic tokens: `text-foreground`, `bg-card`, `text-accent`, `bg-background`, `text-muted`, `border-card-border`
- CSS variables defined in `src/app/globals.css` (`--background`, `--foreground`, `--accent`, etc.)
- Dark mode is the default; light mode activates via `html.light` class
- Responsive: mobile-first approach using `sm:`, `md:`, `lg:` breakpoints

### Animations

- The traffic in the hero and the game are the only animations. Do not add entrance fades, scroll reveals, staggered lists or hover lifts
- Hover, focus and selected states change instantly, with no transition
- Anything that moves on its own has a pause button, stops off screen, and starts paused when the visitor prefers reduced motion
- For reduced motion, use `usePrefersReducedMotion()` from `@/lib/reducedMotion`; Framer Motion's own hook can break hydration
- From Framer Motion, use only `useInView`, `frame` and `cancelFrame`, not `motion` components
- The design rules behind this are in `DESIGN.md`

### State Management

- React Context for global state (theme via `ThemeProvider`, locale via `LocaleProvider`)
- Access via custom hooks: `useTheme()`, `useLocale()`
- Both persist to localStorage

### Internationalization (i18n)

- Custom context-based implementation — no external i18n library
- Two locales: `fr` (default) and `en`
- UI strings live in `src/i18n/translations.ts`
- Dynamic content (experiences, projects, education) is translated in `src/data/resume.ts`
- Usage: `const { t, locale, toggleLocale } = useLocale()`
- When adding new UI text, always add both `fr` and `en` translations
- The home page and the game have one address per language, in `src/lib/site.ts`; other pages use `?lang=`

### Data

- All portfolio content lives in `src/data/resume.ts` with TypeScript interfaces
- Skills, experiences, projects, education, languages, and personal info are typed objects
- When adding new content, follow the existing interface patterns and include both locale translations
- The game takes names, dates and technologies from `resume.ts`; its stages, rules and roads are in `src/data/drivingTest.ts`

### The Game

- `src/lib/drive/drive.ts` holds the rules and knows nothing of the screen; `scene.ts` only draws. Keep it that way
- Everything the player has to do must come from something in the CV, told in the `fact` of the stage
- After changing a road or the `stack` of a job, run `npm run check:road`, then play it: every sign must be within reach without a crash
- What the bar tells the player to do must stay true until the next line replaces it

## Testing Instructions

- No test framework is configured. Verify changes with `npm run build` and `npm run lint`, and the game with `npm run check:road`.
- Manually check both locales (FR/EN) and both themes (dark/light) when modifying UI.

## Security Considerations

- `NEXT_PUBLIC_SITE_URL` is the only environment variable — it is public and safe to reference
- No API routes, no server actions, no database — this is a static portfolio
- Do not add secrets or credentials to any file

## SEO & Metadata

- Metadata of the home page and of the game, for both languages, is in `src/lib/metadata.ts`; `src/app/layout.tsx` holds the base URL and the structured data
- Page titles are rendered as `<title>` by the components, so that they follow the language switch
- `robots.ts` and `sitemap.ts` generate SEO files automatically
- The canonical base URL comes from `src/lib/site.ts`; the `NEXT_PUBLIC_SITE_URL` env var overrides it

## PR & Commit Guidelines

- Run `npm run lint` and `npm run build` before committing
- Keep commits focused: one feature or fix per commit
- Verify both locales and both themes still work after UI changes
