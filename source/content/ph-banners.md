## Product Hunt banners: build it yourself

A brief for the design team to build the Product Hunt gallery and thumbnail in-house. Finish by 4 December so the assets can be reviewed well before the launch in the second week of January 2027.

### Sizes and files

| Asset | Size | Format | Notes |
| --- | --- | --- | --- |
| Thumbnail | 240 × 240 px | PNG or animated GIF (under 3 MB) | The Lotus mascot on a violet background; must read at small size |
| Gallery images | 1270 × 760 px | PNG or JPG | Eight slides, in the order below |
| Optional video | YouTube link | — | The 45-second commercial or the walkthrough |

Name files `lotus-ph-gallery-01.png` to `lotus-ph-gallery-08.png` and `lotus-ph-thumbnail.png`.

### The eight gallery slides

| # | Headline on the slide | What to show |
| --- | --- | --- |
| 1 | Docs as code. GitHub and Document360, synced both ways | The hero: Document360 ⟷ Lotus ⟷ GitHub with the mascot |
| 2 | Your docs in GitHub. Your team in Document360. | Split view: a GitHub repo on one side, the Document360 editor on the other |
| 3 | Commit in GitHub. It's in Document360. | A commit and the article updating with the Synced status |
| 4 | Writers don't need a GitHub account | The Document360 editor with the Publish button |
| 5 | Same lines changed? You decide. | The conflict review: GitHub's version and yours side by side, with Keep GitHub, Keep yours and Keep both |
| 6 | Nothing is silently overwritten | The resolved conflict and "Saving and publishing resume" |
| 7 | Set up with d360.json, or let your agent do it | The repo prepared for Document360 and the agent prompt |
| 8 | Join early access | Logo, mascot and the waitlist URL |

### Design rules

- Use the landing page look: Inter or Geist, Document360 purple (#7f56d9) with the purple-to-pink accent, white or dark indigo backgrounds.
- Use sample data only (`acme/docs`, "Quick start"). No real customer, employee or internal repository names.
- Keep text short: one headline and at most one supporting line per slide, readable on a phone.
- Show the conflict buttons in the product's order (Keep GitHub, Keep yours, Keep both) without pre-selecting one.
- Don't show branches, pull requests or Merge & publish in the editor; they arrive at general availability.

### Review checklist

- [ ] Product checks every screen against the current build
- [ ] Legal checks third-party marks (GitHub logo usage)
- [ ] Each slide tested at 50% zoom for readability
- [ ] Final files uploaded to the shared drive and linked here
