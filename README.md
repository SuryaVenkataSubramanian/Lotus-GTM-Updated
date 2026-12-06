# Document360 Lotus (Beta): GTM command center

**Docs as code. GitHub and Document360, synced both ways.** Your docs in GitHub. Your team in Document360. Always in sync.

This repository is the complete go-to-market kit for Document360 Lotus, the docs-as-code product type of Document360 with two-way GitHub sync. All content follows PRD v0.3.17. It includes the GTM command center, the waitlist landing page, both newsletters, the brand assets and every written resource. It is a static site with no server-side build.

**Where it lives:** the command center is a private Claude artifact, https://claude.ai/artifact/LAGDttmSaxFsVGTDw9hw2C. The Vercel site (lotus-gtm-updated.vercel.app) was retired on 6 Dec 2026 and its project deleted, so that address no longer serves anything. This repository keeps every version of the code and content.

## Publishing the artifact

`node scripts/build-artifact.js <folder>` writes the artifact copy (the command center plus the landing page, both newsletters and their images, with site-root links made relative). Publish that folder's `index.html` to the artifact URL above with the other files beside it. The Word video-script download links to `downloads/` in this repository, because artifacts cannot serve .docx files.

## Pages

Paths inside the artifact (and in this repository):

| Path | What it is |
| --- | --- |
| `index.html` | GTM command center: 22 launch assets, filters by type and phase, search, and the full resource in a pop-up |
| `landing/index.html` | Waitlist landing page (V3 dark and light). The command center now links to the live page at https://document360v2.wpengine.com/docs-as-code/ |
| `newsletters/lotus-newsletter-existing-customers.html` | Existing customers newsletter (HTML for Ortto) |
| `newsletters/lotus-newsletter-trial-demo-leads.html` | Free trial and demo request leads newsletter (HTML for Ortto) |

## Folders

| Folder | Contents |
| --- | --- |
| `assets/` | Images used by the landing page; `brand/` (Lotus mascot, Document360 logo, and the Document360 Lotus logo lockup in light, on-dark and white versions); `ads/customers/` and `ads/writers-pms/` (two premium paid social sets, six 1200 × 628 banners each) |
| `newsletters/` | Both HTML emails and `img/` (hero banners and product shots). The emails load their images from absolute URLs on the retired host (see below); upload the images to Ortto and swap each `src` before sending again |
| `lotus-hero/` | `LotusHero.jsx` for the live site; add the component with `npx shadcn@latest add @react-bits/GradientASCII-JS-CSS` |
| `source/content/` | Every command center resource as Markdown (strategy, product tour, competitive, blog, scripts, Product Hunt, influencers, paid social and more) |
| `source/images/` | Screenshots from the Lotus design, hero visuals and thumbnails used by the command center |
| `source/build/` | The Python builders. `build_v4.py` renders the logo lockup, both newsletters and the two ad sets with headless Chrome; `patch_v4.js` applies them to the command center |

## Theme

Inter and Plus Jakarta Sans; Document360 primary `#7f56d9` (buttons `#6941c6`), neutrals `#18181b` / `#52525b` / `#e4e4e7`, lavender `#f2eefb`. The command center supports light and dark mode.

## Related links

- Command center (Claude artifact): https://claude.ai/artifact/LAGDttmSaxFsVGTDw9hw2C
- Landing page design canvas: https://claude.ai/artifact/C4mmh1oitDopuMyE27WWme

## Files that still point at the retired Vercel host

These load images from `https://lotus-gtm-updated.vercel.app/`, which no longer serves anything, so copies of these emails that were already sent show broken images. The artifact build rewrites them to the copies beside each newsletter.

- `newsletters/lotus-newsletter-existing-customers.html`: `assets/brand/document360-lotus-lockup.png`
- `newsletters/lotus-newsletter-trial-demo-leads.html`: `assets/brand/document360-lotus-lockup.png`, `assets/brand/lotus-mascot-512.png`, `newsletters/img/hero-leads.png`, `newsletters/img/product-leads.png`

## Messaging rules (PRD v0.3.17)

- Name: **Document360 Lotus**, Beta at launch. GitHub is the only Git provider.
- Don't claim Analytics, custom pages, article templates, public API, integrations, Find & Replace, recycle bin, archive, scheduled publish or unpublishing for Lotus.
- Lotus is a new project type: don't promise to convert existing Document360 projects.
- Auto Fix suggests SEO descriptions, tags and related articles (empty fields only).

## Activity tracker (status and notes)

Every activity card has a status (Not started, In progress, Completed) and a notes thread. The schedule at the top lists dated activities in order.

- In the Claude artifact, status and notes are shared through the artifact's own database, so everyone the artifact is shared with sees the same tracker.
- `api/tracker.js` (Upstash Redis) and `vercel.json` are kept for reference from the retired Vercel site; nothing uses them now.
- Opened outside the artifact, the page saves status and notes in each person's browser only and says so on screen.
- People add their name once before posting a note; it's remembered in their browser.
