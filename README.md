# TTFBLab site

Static site (Eleventy) rendered from the evidence repository
[ttfblab/benchmarks](https://github.com/ttfblab/benchmarks).

- Results data is fetched at build time from a **pinned benchmarks commit**
  (`src/_data/benchmarks.js`, override with `BENCHMARKS_SHA`). The footer
  prints the SHA — the site is a view; the repo is the record.
- Brand tokens follow the locked kit (`planning/brand/palette.md`): Signal
  Pink, plum-tinted neutrals, both themes first-class; IBM Plex Sans 700
  display, IBM Plex Mono code, Inter body; wordmark variant B (only the B
  pink). Fonts self-hosted (OFL).
- Deploys to GitHub Pages via `.github/workflows/pages.yml`.

```sh
npm ci
npm run build   # outputs _site/
npm run serve   # local dev
```
