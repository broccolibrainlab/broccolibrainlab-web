# Broccoli Brain Lab

Website for Broccoli Brain Lab: a place where people from different fields connect to build better solutions for the world, across its focus areas — Business Solutions, Gaming and Education. (The Neuroscience Lab pages still exist but are hidden for now; see `hidden` in `site/lib/site.ts`.)
*Observe, Question, Explore.*

## Repository layout

| Path | What it is |
|---|---|
| [`site/`](site/) | The website: a Next.js app exported as a static site. Start with [`site/README.md`](site/README.md). |
| [`.github/workflows/`](.github/workflows/) | `deploy-vercel.yml` deploys `site/` to Vercel on every push to `main`. |
| [`BUILD_BRIEF.md`](BUILD_BRIEF.md), [`START_HERE.md`](START_HERE.md) | The original design and build brief. |
| [`visuals/approved/`](visuals/approved/) | Approved reference images: homepage comps, logo, banner. The hero brain and logo assets are extracted from these. |
| [`visuals/archive/`](visuals/archive/) | Superseded explorations, kept for context only. |
| [`ASSET_MANIFEST.json`](ASSET_MANIFEST.json) | Dimensions and checksums of the untouched source images. |
| [`verification/`](verification/) | Comparison screenshots from the first build, which matched the 1536 × 1024 comp pixel for pixel. The type scale and spacing were changed on request afterwards, so these no longer reflect the current page. |

## Quick start

```bash
cd site
npm install
npm run dev
```

See [`site/README.md`](site/README.md) for building, deploying (including GitHub Pages) and editing.
