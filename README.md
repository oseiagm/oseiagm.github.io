# Samuel Osei's personal website

My personal academic website, live at [oseiagm.github.io](https://oseiagm.github.io).

A single static page built with [Astro](https://astro.build) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

## Design

The site is meant to practise what my research is about, so accessibility is part of the design, not an add-on:

- Set in [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/), a typeface designed by the
  Braille Institute for readers with low vision (self-hosted through Fontsource, no third-party requests).
- Text colours are at least 7:1 against their background in both light and dark mode.
- Keyboard focus is a high-visibility yellow highlight; there is a skip link, real landmarks, and underlined links.
- Light and dark mode follow the system setting, with a toggle that remembers the visitor's choice.
- On small screens everything stacks in reading order, text first.

## Editing content

| What | Where |
| --- | --- |
| Bio, contact links | `src/components/Intro.astro` |
| Research and projects | `src/data/projects.ts` (teaser images go in `src/assets/teasers/`) |
| Grants, honors, service, experience, memberships | `src/data/entries.ts` |
| Page order and section titles | `src/pages/index.astro` |
| Colours, type, layout | `src/styles/global.css` |
| Head tags, footer | `src/layouts/Base.astro` |

## Updating the CV

The CV is written in LaTeX. After recompiling, copy the PDF to `public/Samuel_Osei_CV.pdf` and push.
The URL `/Samuel_Osei_CV.pdf` stays the same.

## Running locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serves dist/
```

## License

The code is available under the [MIT License](LICENSE). Personal content (text, photos, and documents) is not
covered by the license; please don't reuse it.
