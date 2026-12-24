# robowo.news — Robot World News

English-language robot news and a robot directory from **Europe, the US and China**: home and garden robots,
service and delivery robots, logistics, industrial robots and humanoids. Part of WO Industry Media
(with aiwo.news, autowo.news and solarwo.news).

This site is built from the [WO Media template](https://github.com/hogoai/wo-media) (preset `robot`).
Site settings: `src/site.config.ts`. Template updates: `git remote add template https://github.com/hogoai/wo-media.git && git fetch template && git merge template/main`.

## Illustration rule (applies to every article)

**Every article gets its own fresh, distinctive illustration. The simple generated category covers are not good enough.**

1. **One idea per article.** The picture tells that story: its event, place, product or conflict. Do not reuse a
   scene, and do not settle for a generic robot, chart or document icon.
2. **Stories about a product show a product outline drawing**: clear contour lines and recognisable parts
   (sensors, wheels, arms, brushes …), for example as a cutaway, an exploded view or with short callouts for the
   features named in the article.
3. **Original work only.** We draw the type of product ourselves, without logos and without copying a maker's exact
   design, and say so in `imageCredit`. To show the exact model, use an official press picture whose terms
   allow it, with credit.
4. **Accurate.** Labels and numbers in the picture must appear in the article.
5. **Format:** 1600 × 840 px JPG in `public/images/news/<article-id>.jpg`, set as `image`, with `imageAlt` and
   `imageCredit`. Keep the main subject and labels away from the edges.
6. An article is not finished, and its pull request not ready, without this illustration.

The pictures are drawn in code: robot models in `scripts/illustrations/kit.js`, one scene per article in
`scripts/illustrations/scenes.js`. To render one: `npm install --no-save three playwright-core`, then
`node scripts/illustrations/render.mjs <article-id>` (needs Google Chrome).

---

# WO Media — site template for WO Industry Media

One codebase for every WO Industry Media site: English-language industry news from **Europe, the US and
China**, plus a directory (AI tools, companies …). It is the aiwo.news structure with everything
site-specific moved into a single config file.

| Preset | Site | Directory | Look |
|---|---|---|---|
| `ai` | aiwo.news — AI World News (reference: builds the same pages as aiwo.news) | AI tools at `/tools/` | navy + ice blue |
| `auto` | autowo.news — Auto World News *(domain to confirm)* | companies at `/companies/` | graphite + amber |
| `solar` | solarwo.news — Solar World News *(domain to confirm)* | companies at `/companies/` | dark green + sun yellow |
| `robot` | robowo.news — Robot World News | robots at `/robots/` | deep indigo + mint |

Static site: Astro, Markdown content, GitHub Pages. No database, no Google Fonts, no tracking.

## Start a new site

1. On GitHub: create the new site's repository (e.g. `hogoai/autowo.news`) and copy this template into it
   (or click **Use this template** if the repo is marked as a template).
2. Pick a preset and make it the site's config:
   ```sh
   npm install
   npm run new-site -- auto      # or: solar, ai
   ```
   This copies `src/presets/auto.ts` into `src/site.config.ts` and writes `public/CNAME`.
3. Edit `src/site.config.ts` — search for `TODO`: name, domain, e-mail, `github.repo`, colours.
4. `npm run dev` → http://localhost:4321
5. GitHub → Settings → Pages → Source: **GitHub Actions**; add the custom domain there and at the domain registrar.
6. Push to `main`: the workflow builds and deploys. Every pull request is build-checked first.

A new site starts empty ("coming soon" placeholders). Content arrives as pull requests (see `CLAUDE.md`)
or through the editor at `/admin/` (see `docs/admin.md`).

## What lives where

| File | What it controls |
|---|---|
| `src/site.config.ts` | **Everything site-specific**: name, domain, logo text, colours, homepage hero, regions and their focus, news categories (and which cover drawing each gets), directory name, URL folder, categories, sub-categories, filters, quick links, About/Advertise text |
| `src/presets/*.ts` | Ready-made configs (`ai`, `auto`, `solar`); copy one to start a site, or add a new one for the next industry |
| `src/config/types.ts` | What each config field means |
| `src/content/news/`, `src/content/tools/` | Articles and directory entries (Markdown). The folder is called `tools` on every site; the URL comes from `directory.slug` |
| `src/admin/config.template.yml` | Editor fields for `/admin/`; options (regions, categories …) are filled in from the config at build time |
| `EDITORIAL.md`, `docs/editorial/<preset>.md` | Editorial rules for all sites, and the focus per site |
| `docs/article-template.md`, `docs/tool-template.md` | Templates for articles and directory entries |
| `src/content/fairs/`, `docs/fair-template.md` | Trade fairs page (`/trade-fairs/` — or e.g. "Auto Shows" at `/auto-shows/` via `fairs.slug`/`navLabel`; linked in the footer): the industry's key fairs, with dates, our coverage and an offer to organisers (`fairs` in the config) |
| `src/data/ads.ts` | Banner ads (empty = no banners) |

Generated from the config at build time, so there are no image files to swap per site: favicon, square
logo (`/logo-512.png`), default share image (`/og-default.jpg`), article cover art, `robots.txt`, the
editor config, and the IndexNow key file (only if `indexNowKey` is set).

## Add another industry

Copy `src/presets/solar.ts` to `src/presets/<new>.ts`, change the names, colours, region focus lines, news
categories and directory categories, then `npm run new-site -- <new>`. IDs end up in URLs and in every
article's front matter, so settle them before the first article. All IDs (regions, news categories,
directory categories) must be unique across lists — the build says so if two clash.

Cover motifs available for `news.categories[].motif`: `models`, `policy`, `research`, `compute`,
`robotics`, `industry`, `funding`, `solar`, `vehicle`, `battery`, `products`, `cleaning`, `mower`.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Local preview with live reload |
| `npm run build` | Fetch logos, type-check, build into `dist/` |
| `npm run check` | Type-check only |
| `npm run new-site -- <preset>` | Make a preset the active site config |

While a site has no articles yet, the build prints "collection … is empty" notices. They are harmless and
stop once the first article and directory entry exist.

## Before commercial launch (Germany)

The About page has a TODO: German law (§ 5 DDG, § 18 MStV) requires a full Impressum with name and postal address.
