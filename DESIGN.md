---
name: Sacha Amara’s portfolio
description: A portfolio set inside the Paris ring road
colors:
  bitumen: "#26262a"
  papier-rose: "#fab8bf"
  papier-rose-page: "#fcc6cb"
  road-marking-white: "#fbf5f6"
  brake-light-dark: "#c71336"
  brake-light-light: "#ff515a"
typography:
  headline:
    fontFamily: "Overpass, sans-serif"
    fontSize: "clamp(2rem, 1.6rem + 1.6vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Overpass, sans-serif"
    fontSize: "clamp(1.625rem, 1.5rem + 0.6vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Overpass, sans-serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)"
    lineHeight: 1.45
  body:
    fontFamily: "Overpass, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.55
rounded:
  panel: "1.75rem"
  control: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.papier-rose}"
    textColor: "{colors.bitumen}"
    rounded: "{rounded.control}"
    height: "3rem"
    padding: "0 1.5rem"
---

# Design System: Sacha Amara’s portfolio

## Overview

Everything comes from two facts in the CV: software that monitors the Paris ring road, and the booking service for driving tests. The road is the ring road, traced through its gates. The pink is the _papier rose_, the old French driving licence. The typeface is the open version of the one on road signs, sponsored by Red Hat, who also make OpenShift, Ansible and Keycloak.

The page tells one story properly, how a server that was asked over and over now sends updates, and tells it twice: as traffic in the hero, as a wall of question marks in the current job. Everything around it stays quiet.

## Colors

- **Bitumen** and **papier rose** swap roles between themes. Dark: bitumen page, pink road. Light: pink page, bitumen road. Build with `bg-accent` / `text-accent-foreground` and both themes follow.
- **Accent fields** mark what matters most: the current job, the skills sign, the contact section, the mobile menu. Two of them never touch: a quiet section always comes between.
- **Brake-light red** (`--alert`) only means "stopped". It is never an error colour or a decoration.
- **Blue and green** exist for the blue/green deployment diagram, and for the stage of the game that tells the same story.
- **Road-marking white** (`--marking`) is the player’s side in the game, in both themes: their car, and what they should drive through. The other vehicles have a colour of their own (`--traffic`), far from white in both themes, so that nothing to avoid looks like something to pick up.
- On an accent field, set `[--muted:var(--accent-muted)]` so `text-muted` keeps its contrast, and `[--background:var(--accent)]` if something inside is drawn in the colour behind it.
- `paper` turns every token to ink on white. The CV uses it, and so does anything printed.

## Typography

Overpass alone, in weights 400 and 800, with 700 for names and labels.

**The headline rule.** The largest words of a block say what was done, never where you are. Reading only the `text-headline` lines must be enough to know what Sacha does. Section titles (`text-title`) stay smaller.

A name and its duration share one size: the name is bold, the duration regular, like a road sign and its distance.

Overpass sits 0.1em high in its line box. Wrap any label inside a pill in `trim-label` to centre it.

## Layout

- Sections: `px-4 sm:px-6 lg:px-12`, with `py-20` or `py-24`, around `mx-auto max-w-6xl`. The header and hero run wider.
- In the hero, the ring sets the scale: `--ring` is its width, and the title is sized from it. Below `lg`, the title and the explanation come before the ring, and the switch moves inside it.
- The hero stops short of the fold, so the next section shows.
- Body text stays under 75 characters.

## Elevation & Depth

Flat. No shadows, no blur, no gradients. Depth comes from colour fields.

## Shapes

Panels use 1.75rem corners, controls are pills, vehicles and bars are barely rounded. Diagrams are roads: a thick stroke, with vehicles on it. A slider is a thin line with a solid handle, so that it never looks like the result it changes.

## Components

- **Ring road:** a real car-following simulation (`src/lib/traffic.ts`). Once in sight, it opens on "Before", a jam, then the switch moves to "After" once. What the switch says always matches what the road shows. It stops off screen, has a pause button, and shows a still frame when the visitor prefers reduced motion.
- **Polling comparison:** one minute on two roads of the same size, the first full of "?", the second with a single "!". It has to make sense before anyone touches it, so the one slider comes last. The numbers are labelled as examples before anything else.
- **Skills sign:** a road sign, with names on the left and years on the right, like distances. The years are counted from the dates in `resume.ts`, full years only, and periods that overlap count once. No legend, no self-assessed levels.
- **Game:** a driving test on the same ring road. It opens on the ring seen from the sky, comes down to the road, and goes back up to show the result, with a red mark where the player was stopped. The marks use the scales of the French test: 40 for the code, one for each sign picked up, and 31 for the driving. The bar always says what to do, in a rule taken from what Sacha did there. Once the stage is over, it says what is true behind it, and the page below tells it in full. Whatever was missed comes back in the last stretch. Gates and landmarks are where they are in Paris. It is silent until the player turns the sound on. Everyone can choose a slower pace, which comes first for visitors who prefer reduced motion.
- **Text links** are always underlined, and the underline thickens on hover.

## Do's and Don'ts

- **Do** state facts from the CV, with dates. **Don't** add scores, counters or claims nobody can check. Example values are labelled as examples, and the marks of the game are the player’s, never Sacha’s.
- **Do** write what Sacha did, in the first person. **Don't** list tools as if they worked alone.
- **Do** let state changes work without animation. **Don't** add entrance fades or hover lifts.
- **Don't** add labels above headings, numbered sections, chips for keywords, or grids of identical boxes.
