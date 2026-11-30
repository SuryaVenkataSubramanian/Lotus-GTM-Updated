# Document360 Lotus (Beta): GTM command center

**Docs as code. GitHub and Document360, synced both ways.** Your docs in GitHub. Your team in Document360. Always in sync.

This repository is the complete go-to-market kit for Document360 Lotus, the docs-as-code product type of Document360 with two-way GitHub sync. All content follows PRD v0.3.17. It includes the GTM command center, the waitlist landing page, both newsletters, the brand assets and every written resource. It is a static site with no build step and deploys on Vercel as is.

## Pages

| URL | What it is |
| --- | --- |
| `/` | GTM command center: 22 launch assets, filters by type and phase, search, and the full resource in a pop-up |
| `/landing` | Waitlist landing page (V3 dark and light). The command center now links to the live page at https://document360v2.wpengine.com/docs-as-code/ |
| `/newsletters/lotus-newsletter-existing-customers` | Existing customers newsletter (HTML for Ortto) |
| `/newsletters/lotus-newsletter-trial-demo-leads` | Free trial and demo request leads newsletter (HTML for Ortto) |

## Folders

| Folder | Contents |
| --- | --- |
| `assets/` | Images used by the landing page; `brand/` (Lotus mascot, Document360 logo, and the Document360 Lotus logo lockup in light, on-dark and white versions); `ads/customers/` and `ads/writers-pms/` (two premium paid social sets, six 1200 × 628 banners each) |
| `newsletters/` | Both HTML emails and `img/` (hero banners and product shots). The emails load their images from this site; to serve them from Ortto instead, upload the images and swap each `src` |
| `lotus-hero/` | `LotusHero.jsx` for the live site; add the component with `npx shadcn@latest add @react-bits/GradientASCII-JS-CSS` |
| `source/content/` | Every command center resource as Markdown (strategy, product tour, competitive, blog, scripts, Product Hunt, influencers, paid social and more) |
| `source/images/` | Screenshots from the Lotus design, hero visuals and thumbnails used by the command center |
| `source/build/` | The Python builders. `build_v4.py` renders the logo lockup, both newsletters and the two ad sets with headless Chrome; `patch_v4.js` applies them to the command center |

## Theme

Inter and Plus Jakarta Sans; Document360 primary `#7f56d9` (buttons `#6941c6`), neutrals `#18181b` / `#52525b` / `#e4e4e7`, lavender `#f2eefb`. The command center supports light and dark mode.

## Related links

- Command center (Claude artifact): https://claude.ai/artifact/LAGDttmSaxFsVGTDw9hw2C
- Landing page design canvas: https://claude.ai/artifact/C4mmh1oitDopuMyE27WWme

## Messaging rules (PRD v0.3.17)

- Name: **Document360 Lotus**, Beta at launch. GitHub is the only Git provider.
- Don't claim Analytics, custom pages, article templates, public API, integrations, Find & Replace, recycle bin, archive, scheduled publish or unpublishing for Lotus.
- Lotus is a new project type: don't promise to convert existing Document360 projects.
- Auto Fix suggests SEO descriptions, tags and related articles (empty fields only).

## Activity tracker (status and notes)

Every activity card has a status (Not started, In progress, Completed) and a notes thread. The schedule at the top lists dated activities in order.

- On Vercel, status and notes are shared through `api/tracker.js`, which stores them in Upstash Redis. Connect a Redis database from Vercel > Storage > Marketplace (Upstash) so the `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) environment variables exist, then redeploy.
- Until storage is connected, the page saves status and notes in each person's browser only and says so on screen.
- People add their name once before posting a note; it's remembered in their browser.
