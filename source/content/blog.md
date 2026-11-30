## SEO brief (remove before publishing)

| Item | Value |
| --- | --- |
| Primary keyword | docs as code |
| Secondary keywords | GitHub documentation sync · two-way Git sync · docs as code tools · Markdown documentation in GitHub · docs in pull requests |
| Search intent | Commercial investigation: teams choosing a docs-as-code platform |
| Meta title (≤60) | Docs as Code With Two-Way GitHub Sync: How Lotus Works |
| Meta description (≤155) | Keep docs in GitHub and edit them in Document360. Lotus syncs both ways, and when the same lines change on both sides, you choose what to keep. |
| URL | /blog/docs-as-code |
| Length | ~1,600 words |
| Internal links | Lotus waitlist page · GitHub extension docs · Document360 knowledge base page |
| Media | Hero visual; screenshots of connect, sync status and conflict review; walkthrough video embed |
| Schema | Article + FAQPage + VideoObject |
| Publish date | 7 December 2026 |
| Status note | Early access opens 14 December 2026; general availability is tentatively planned for January 2027 |

Validate "docs as code" against "docs as code tools" and "documentation as code" in Semrush or Ahrefs before publishing.

---

# Docs as Code Without Leaving Writers Behind: Two-Way GitHub Sync With Document360 Lotus

## Why docs as code keeps splitting teams in two

Docs as code is simple to describe: keep documentation in the same repository as the product, write it in Markdown, and review it with pull requests. Developers love it. Docs ship with the code, every change has a reviewer, and history lives in Git.

The trouble starts with everyone else. Technical writers, product managers and support leads don't want to clone a repo to fix a typo. So teams end up with two copies of every doc: Markdown in GitHub for the developers, and a pasted version in the knowledge base for customers. The two drift apart a little more with every release.

The fix isn't choosing one camp. It's keeping one source of truth that both camps can edit, in the tool each already uses.

## What docs as code needs to work for a whole team

A docs-as-code setup that works for the whole team does five things:

1. **Syncs both ways.** A commit in GitHub shows up in the editor, and an edit in the editor shows up in GitHub.
2. **Brings Git to the browser.** Commits from the editor without a terminal, with branches and pull requests to follow.
3. **Makes conflicts readable.** When both sides change the same paragraph, a writer can choose without reading merge markers.
4. **Fits existing repos.** Any branch, docs in a subdirectory, and a clear way to describe structure.
5. **Publishes to a real knowledge base.** Search, navigation, AI answers and localization, not just a static site.

## How Document360 Lotus does docs as code

Lotus is Document360's docs-as-code experience. Your docs live in a GitHub repository and stay in sync with Document360 in both directions.

![Lotus keeps GitHub and Document360 in sync both ways](img:herobare)

### Connect a repository in minutes

Choose **Document360 Lotus** when you create a project, authorize GitHub and install the Document360 GitHub App. Pick any repository and branch; if your docs live in a subdirectory, point Lotus at it. Lotus looks for a `d360.json` manifest that maps folders to categories and files to articles.

![Connect with GitHub](img:connect)

### Let your coding agent prepare the repo

Lotus reads your repo structure from a small `d360.json` file at the root. No `d360.json` yet? Lotus gives you a prompt to paste into Claude Code, Cursor or Codex. The agent prepares the repository for Document360: images go into an assets folder, articles into a language folder, each category gets a README, and `d360.json` lists every category and article in order. It commits the changes, and you re-check in Document360.

### Edit anywhere, sync everywhere

After the first sync, developers keep committing to GitHub and writers edit in Document360. The top bar always shows where things stand: Synced, Syncing, Updates waiting, or Sync failed.

### Coming with general availability: branches and pull requests

At general availability, writers will be able to create a working branch, save changes to it as a commit, open a pull request and use **Merge & publish** without leaving Document360. Early access starts with two-way sync, publishing and conflict resolution.

### Conflicts you can actually resolve

When a GitHub commit and a Document360 edit change the same lines, Lotus flags a conflict instead of picking a winner, and shows both versions side by side. Changes to different parts of an article merge on their own. Keep GitHub's version, keep yours, or keep both, then mark the article resolved. Saving and publishing stay paused for that article until it's resolved, and while someone is resolving it, it's locked so no one overwrites their work.

![Review conflicts](img:conflicts)

### Publish with a safety net

Every publish starts with a full list of what changed: articles, snippets, glossary terms, variables and tags. Auto Fix suggests SEO descriptions, tags and related articles for the pages you changed. Publishing writes the commit to GitHub first, then updates your knowledge base.

### No GitHub account needed for writers

Writers and product managers never need a GitHub account. What they can edit, save, publish or merge follows their Document360 role, and GitHub permissions never grant access in Document360. At general availability, publishing to a protected branch will open a pull request so your review rules still apply.

### Every change on the record

Link your GitHub account, and your Document360 publishes are committed under your own GitHub account, while commits you make in GitHub are credited to you in Document360's audit log and as a contributor on the knowledge base site. The audit log records pushes, publishes and conflict resolutions, with the files each one changed.

## Choosing a docs-as-code platform: a checklist

| Question | Why it matters | Document360 Lotus |
| --- | --- | --- |
| Does sync run both ways? | One-way sync recreates the two-copies problem | Yes, GitHub ⇄ Document360 |
| Any branch, any folder? | Real repos aren't tidy | Any branch, subdirectory support |
| Can non-developers contribute? | Otherwise writers stay locked out | Yes, in the Document360 editor (branches and PRs at general availability) |
| How are conflicts resolved? | Merge markers stop non-developers cold | Side by side in the browser, only when the same lines change |
| What happens when sync fails? | Silent failures erode trust | File-level errors with line numbers and a fix prompt |
| Do writers need a GitHub account? | Accounts and seats block adoption | No. Access follows the Document360 role |
| What do readers get? | Docs are for customers | A full knowledge base with Eddy AI search, chatbot and localization |

## Frequently asked questions

**What is docs as code?**
An approach where documentation lives in a version-controlled repository, is written in plain text such as Markdown, and goes through the same review process as code.

**Can non-developers work in a docs-as-code workflow?**
Yes, if the platform syncs both ways. With Lotus, writers edit in Document360, and Lotus turns their published changes into commits in GitHub.

**What is d360.json?**
A file in your repository that maps folders to categories and Markdown files to articles. It's required to connect a repository, and your coding agent can prepare it from a prompt Lotus provides.

**How is Lotus different from Document360's GitHub extension?**
The extension syncs one way, from the main branch of GitHub into Document360, and keeps working for existing projects. Lotus is a new project type that syncs both ways, on any branch, with conflicts resolved in the editor.

**Which Git providers does Lotus support?**
Lotus works with GitHub repositories (GitHub.com). GitHub Enterprise Server, GitLab, Bitbucket and Azure DevOps aren't supported yet.

**When can we try it?**
Early access opens on 14 December 2026 for selected teams from the waitlist. General availability is tentatively planned for January 2027.

## One source of truth, two ways to edit it

Docs as code shouldn't mean choosing between developers and everyone else. With Lotus, your docs live in GitHub, your team works in Document360, changes sync both ways, and when the same lines change on both sides, you choose what to keep.

**[Join the Lotus waitlist →]**
