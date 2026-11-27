# Hassan Mekouar — Mekouar Maths · website concept

> **Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.**
> This is an unsolicited design proposal. It is not affiliated with, commissioned or endorsed by Hassan Mekouar or by Groupe Scolaire Les Cracks.

Live demo: https://mansour-technologies.github.io/hassan-mekouar-website-concept/

## What it is
A single-page static showcase (site vitrine) for the mathematics teacher Hassan Mekouar (YouTube channel **Mekouar Maths**, 2 BAC & 1 BAC SM). It has six sections:
- **Le professeur:** who he is.
- **Au tableau:** his own board example, transcribed: « f est-elle continue en 1 ? ».
- **Programme:** cours, exercices corrigés, révisions.
- **Vidéos:** his 2026 lesson, plus the 2020 lessons published by Groupe Scolaire Les Cracks.
- **Étudier avec lui:** his three instructions to students, quoted.
- **Contact:** verified YouTube channel only.

Art direction, « Le tableau blanc »:
- The page is the white board he teaches at.
- His official video poster dissolves into it.
- The colours are his markers (black, red, blue), with his channel's amber as a rare accent.
- Type: Schibsted Grotesk (display/UI), STIX Two Text (mathematics) and Gochi Hand (marker notes).

There is no backend, form, account, storage, price or tracking. Every page is `noindex, nofollow`, and robots.txt disallows everything.

## Stack
- Astro 7 (static output, base `/hassan-mekouar-website-concept/`), TypeScript, plain CSS.
- Fonts are self-hosted through @fontsource (OFL): `@fontsource-variable/schibsted-grotesk`, `@fontsource/stix-two-text`, `@fontsource/gochi-hand`.
- GitHub Actions deploys to GitHub Pages (Node 22).

```bash
npm ci
npm run dev        # local dev
npm run build      # static build in dist/
npm run preview    # serve dist/ like GitHub Pages on :4392
npx playwright install chromium
npm test           # Playwright suite against the local build
npm run test:live  # same suite against production
npm run og         # re-render public/og.png (typographic, no photo)
```

Configuration (identity, links, videos, posters, quotes) lives in `src/data/site.ts`.

## Images and permissions
**No photo of the teacher is stored in this repository.** His face appears only through YouTube's own images, hotlinked from `i.ytimg.com`. Each image is the click-to-play poster of that same official video: a youtube-nocookie iframe loads only on click. Each poster is credited, and a typographic fallback takes over if the image fails.

| Placement | Official image | Video | Permission still needed |
|---|---|---|---|
| Hero | `i.ytimg.com/vi_webp/5KxpXeZQ6rA/maxresdefault.webp` | Mekouar Maths — « 2 BAC : Limites et continuité — Partie 1 » | Replace with a high-resolution portrait at the board, on approval |
| Le professeur | `i.ytimg.com/vi_webp/P5v2loUyHUM/maxresdefault.webp` | GS. LESCRACKS — MATHS 2A Bac SVT, Partie 1-2 (2020) | Teacher's and school's approval |
| Au tableau | `i.ytimg.com/vi/5KxpXeZQ6rA/hq1.jpg` | Mekouar Maths (same lesson) | Teacher's approval |
| Programme | `i.ytimg.com/vi_webp/CxW6YSooijs/maxresdefault.webp` | GS. LESCRACKS — Partie 2 (2020) | Teacher's and school's approval |
| Vidéos | `5KxpXeZQ6rA/hq2`, `0w7WeQKGW5Y/maxresdefault`, `CxW6YSooijs/hq2`, `P5v2loUyHUM/hq3`, `I8Z7RKH6Z7s/maxresdefault` | Each its own video | Teacher's approval (2020 videos: also the school's) |

The OG image (`public/og.png`) and favicon are original typographic artwork and contain no photo.

**Assets to replace on approval:**
- His studio portrait (YouTube avatar) as the hero image. It is not used here without his permission.
- 3–4 high-resolution photos at the board.
- His current Instagram, email and WhatsApp registration line. `whatsapp: null` in `src/data/site.ts` keeps the button hidden: « WhatsApp number to be inserted on the teacher's approval ».

## Known limitations
- Only one video exists on his own channel (October 2026). The content section therefore also shows his four 2020 lessons from the school's channel.
- The end of the board calculation (factorisation and conclusion) is written by us. The site says so explicitly.
- No city, prices, schedule or private-lesson offer is shown, because none is published.

## Rights
All rights reserved — Mansour Technologies. No open-source licence is granted.
Concept digital proposé par Mansour Technologies — https://mansourtechnologies.com/
