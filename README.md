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
5. Give it a stage in the game: see below.

The current-job panel, the durations and the years on the skills sign follow from those dates. They are counted when the site is built.

The English version has its own address, `/en`.

## Update the CV

`/cv` lays out the same content on paper, in both languages. After a change, open `/cv?lang=fr` and `/cv?lang=en`, print each to PDF (A4, with background graphics, no headers), and save them as `public/cv-sacha-amara-fr.pdf` and `public/cv-sacha-amara-en.pdf`. `personalInfo.cv` decides which file the download button gives.

## The ring road

The hero runs a small traffic simulation. `src/lib/traffic.ts` moves the vehicles with the Intelligent Driver Model, `src/lib/ringScene.ts` draws them, and `src/data/ringRoad.ts` holds the outline of the boulevard périphérique.

## The game

`/jeu` (`/en/game` in English) is a driving test on the ring road, through the jobs and projects of the CV. Names, dates and technologies come from `src/data/resume.ts`. The rest is in `src/data/drivingTest.ts`: for each stage, its rules, what is true behind them, and its road, drawn with one character per lane:

```
"..+.",   a technology to pick up, in the third lane
"....",
".c..",   a car in the second lane
"##.#",   three closed lanes
```

The list of characters is at the top of that file. A technology added to a job after its road was drawn gets a row of its own at the end of the stage.

After a change to a road, or to the technologies of a job, check that the game can still be won:

```bash
npm run check:road    # Node 22.18 or later
```

It tries every way round, and fails if no driver can pick up every sign without a crash. In that case, leave more empty rows around the obstacles. It also says how long the lap takes: the texts announce 90 seconds, in `src/i18n/translations.ts`.

The code is in `src/lib/drive`: `course.ts` lays out the lap, `drive.ts` holds the rules, and `scene.ts` draws the road in perspective on a canvas, without any library. `src/data/paris.ts` says where the landmarks, the woods and the Seine are.

The pictures shown when the game is shared, `opengraph-image.png` in `src/app/jeu` and `src/app/en/game`, are captures of the last stage, with a sign added on the left.

Design rules are in `DESIGN.md`.
