## The waitlist landing page

The full page is designed on its own canvas in the Lotus design language (Inter, Document360 purple, the onboarding card illustration), with the GradientASCII animation in the hero and final call to action. **[Open the landing page design →](https://claude.ai/artifact/C4mmh1oitDopuMyE27WWme)**. The live waitlist page is at https://document360v2.wpengine.com/docs-as-code/.

![The top of the landing page](img:landing_thumb)

## What changed from the team's feedback

The page now leads with the one thing competitors lack: **conflicts shown side by side and resolved by a person, never silently overwritten, for writers who never touch Git.** Two-way GitHub sync stays in the headline as the entry ticket.

| # | Feedback | Done on the page |
| --- | --- | --- |
| 1 | Subline carries the differentiator | "Your docs in GitHub. Your team in Document360. When both change the same article, nothing is silently overwritten." |
| 2 | Hero shows the conflict moment | Animated loop: a Document360 edit and a GitHub commit arrive, the conflict card pops up with "Publishing paused", Keep both is pressed, and it ends "Resolved · Ready to publish". Sample data only |
| 3 | Reorder the chips | Conflicts resolved in the browser · No GitHub account for writers · Two-way GitHub sync · GitHub.com repositories · Connect any branch and folder |
| 4 | Dedicated conflict section | "When GitHub and Document360 disagree, you decide." Auto-playing walkthrough: each step (Lotus spots it, See both versions side by side, Choose and resolve) has its own visual, a thin loader runs 2 seconds, then the next step lights up, and it loops. Dark blue band |
| 5 | Trust strip under the hero | Indigo band with a thin purple-pink strip on top: Your docs stay in your repo · One reviewable commit per publish · Only the repos you choose · Roles stay in Document360 |
| 6 | FAQ on ownership | "Do our docs stay in our own repository? Yes. Your articles are Markdown files in your GitHub repository." (product to confirm wording) |
| 7 | Visible d360.json prompt | New "Bring your repo" section: folder-to-category map and a copy-able prompt block (placeholder until product supplies the text) |
| 8 | Proof band | Not added: no approved customer count, logos or quote yet, and placeholders must not ship |
| 9 | Qualify "Any branch" | Chip now reads "Connect any branch and folder"; working branches and pull requests are marked as arriving at GA |
| 10 | Tighten the form | Form now posts (POST) and says "Lotus starts with GitHub.com." under the hosting question. The endpoint is still the staging URL until marketing ops provides production |
| — | Footer links | Privacy and Terms now use the canonical document360.com/privacy/ and /terms/ URLs |

## Page structure, top to bottom

| Section | Headline | Notes |
| --- | --- | --- |
| Hero | **Docs as code. GitHub and Document360, synced both ways** | New subline, reordered chips, conflict-moment visual, "Join the waitlist" opens the form |
| Trust strip | — | Four trust points on an indigo band |
| The problem | Most teams keep two copies of every doc | Light band, as recommended, so the dark band is saved for conflicts |
| Conflicts | When GitHub and Document360 disagree, you decide. | Dark blue band, auto-playing three-step walkthrough with a visual per step |
| How it works | From your repo to a live knowledge base in three steps | Unchanged |
| Bring your repo | Your folders become your knowledge base | Repo tree → categories, plus the agent prompt block |
| Customers | Already using our GitHub extension? | Unchanged; product to verify the extension rows |
| FAQ | Questions, answered | Nine questions, including repository ownership |
| Final CTA | Your docs in GitHub. Your team in Document360. | Opens the same form |
| Footer | — | Privacy Policy · Terms · Contact |

## Still open before production

- Production form endpoint (the form posts to the staging URL today)
- Final d360.json prompt text from product
- Approved proof (customer count, logos, design-partner quote)
- Public dates approved by Prem (FAQ shows December 2026 early access and January 2027 general availability)
- Product check of the GitHub extension comparison rows and the ownership FAQ wording

## Guardrails

Never name or criticise a competitor on the page. Don't claim AI that auto-updates docs, GitLab/Bitbucket/Azure DevOps/GitHub Enterprise Server, "always in sync", "nothing is imported if a sync fails", MDX support, or branches and pull requests at early access.

## SEO

- **Title tag:** Document360 Lotus: Docs as Code with Two-Way GitHub Sync
- **Meta description:** Keep your docs in a GitHub.com repository and edit them in Document360. Document360 Lotus syncs both ways. Join the waitlist for the Beta.
- **Primary keyword:** docs as code; secondary: GitHub documentation sync, two-way Git sync
- Keep the H1, the FAQ and the comparison table as real text; mark up the FAQ with FAQPage schema.

## H1 alternatives (all start with "Lotus")

1. Lotus syncs your docs between GitHub and Document360, both ways
2. Lotus brings docs as code to Document360
3. Lotus keeps your repo and your knowledge base in sync
4. Lotus puts your docs in GitHub and your team in Document360
5. Lotus turns your docs repo into a knowledge base everyone can edit
