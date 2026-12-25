# Sacha Amara’s portfolio

The site of a full-stack Java/React and DevOps developer in Paris: <https://my-portfolio-new-zeta-six.vercel.app>. Next.js, React, TypeScript, Tailwind CSS.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

The address of the site is in `src/lib/site.ts`, and `NEXT_PUBLIC_SITE_URL` overrides it. The CV prints that address, so update the PDFs when it changes.

## Update the content

Everything the page says about Sacha lives in `src/data/resume.ts`, in French and English. Interface labels are in `src/i18n/translations.ts`.

To add a job:

1. Add it at the top of `experiences`, with a `start` and no `end`.
2. Give the previous job its `end`.
3. Add the new id to `usedIn` for each skill it used.
4. Add its details to `cvEntries` so that it appears on the CV.

The current-job panel, the durations and the years on the skills sign follow from those dates. They are counted when the site is built.

The English version has its own address, `/en`.

## Update the CV

`/cv` lays out the same content on paper, in both languages. After a change, open `/cv?lang=fr` and `/cv?lang=en`, print each to PDF (A4, with background graphics, no headers), and save them as `public/cv-sacha-amara-fr.pdf` and `public/cv-sacha-amara-en.pdf`. `personalInfo.cv` decides which file the download button gives.

## The ring road

The hero runs a small traffic simulation. `src/lib/traffic.ts` moves the vehicles with the Intelligent Driver Model, `src/lib/ringScene.ts` draws them, and `src/data/ringRoad.ts` holds the outline of the boulevard périphérique.

Design rules are in `DESIGN.md`.
