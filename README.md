# Samuel Osei's personal website

My personal academic website, live at [oseiagm.github.io](https://oseiagm.github.io).

Built with [Astro](https://astro.build) as a single static page and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

## Editing content

- `src/components/Intro.astro`: bio paragraphs and contact links
- `src/data/projects.ts`: Research & Projects entries (title, authors, links, optional teaser image in `src/assets/teasers/`)
- `src/data/entries.ts`: grants, honors, leadership & service, experience, memberships
- `src/styles/global.css`: all styling (light and dark mode)

## Updating the CV

The CV is written in LaTeX (`Samuel-Osei-Academic-CV-LaTeX/main.tex`). After recompiling, copy the PDF to
`public/Samuel_Osei_CV.pdf` and commit. The URL `/Samuel_Osei_CV.pdf` stays the same.

## Running locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serves dist/
```

## Credits

Design adapted from [Kuan Heng (Jordan) Lin's website](https://github.com/kuanhenglin/kuanhenglin.github.io), itself inspired by [Jon Barron's website](https://jonbarron.info).

## License

The code is available under the [MIT License](LICENSE). Personal content (text, photos, and documents) is not covered by the license — please don't reuse it.
