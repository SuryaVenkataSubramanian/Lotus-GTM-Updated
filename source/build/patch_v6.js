// v6: longer launch posts (each a different Lotus outcome) and a short, plain existing-customers email.
// Run from the repo root after `python -I source/build/build_v4.py email`:  node source/build/patch_v6.js
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const IDX = path.join(ROOT, 'index.html');
const IMG = path.join(ROOT, 'source', 'images');
const WAITLIST = 'https://document360v2.wpengine.com/docs-as-code/';
const OLD_TITLE = 'Social media shoutout series (8 posts)';
const NEW_TITLE = 'Social media launch series (8 posts)';

function must(c, m) { if (!c) { console.error('FAILED: ' + m); process.exit(1); } }

let h = fs.readFileSync(IDX, 'utf8');
const crlf = h.includes('\r\n');
if (crlf) h = h.replace(/\r\n/g, '\n');

// ------------------------------------------------------------------ posts
const POSTS = [
  {
    n: 1, date: '2 December', theme: 'Launch: introducing Document360 Lotus', outcome: 'One source of truth for engineering and documentation', img: 'adw1', vis: 'W1 · Docs as code, without Git overhead',
    li: `Introducing Document360 Lotus: docs as code, with GitHub and Document360 synced both ways. 🪷

For years, documentation teams have had to make a choice. Keep docs in GitHub, next to the code, and ask writers to learn Git. Or keep them in a knowledge base, and ask developers to leave the workflow they rely on.

Document360 Lotus removes that choice.

It is a new Document360 project type that connects a GitHub repository to your knowledge base and keeps the two in sync, in both directions:

→ Developers write and update documentation in GitHub, as Markdown, alongside the code
→ Technical writers and product managers edit and publish in the Document360 editor
→ Every change is synced across both platforms, so there is only ever one version of the truth

Your documentation stays in your own repository. Your knowledge base stays complete, searchable and easy to edit. And nobody copies a change from one place to the other again.

Early access opens to selected teams from the waitlist this month.

Join the waitlist: [waitlist link]

#DocsAsCode #Documentation #GitHub #TechnicalWriting #ProductLaunch`,
    x: [
      'Introducing Document360 Lotus 🪷 Docs as code. GitHub and Document360, synced both ways. Developers commit in GitHub. Writers and PMs edit in Document360. One source of truth. [waitlist link]',
      'Lotus is a new Document360 project type. Your Markdown stays in your GitHub repository, and every change made on either side is synced to the other. Early access opens this month. #DocsAsCode',
    ],
  },
  {
    n: 2, date: '4 December', theme: 'The cost of two copies', outcome: 'Repository and knowledge base stay aligned on every release', img: 'adc3', vis: 'C3 · End one-way documentation drift',
    li: `Most documentation teams maintain two versions of the truth.

One copy lives in GitHub, next to the code. The other lives in the knowledge base, where customers read it. Keeping them aligned has always been manual, and the cost shows up in ways that add up:

• Developer updates are retyped into the knowledge base by hand
• Edits made in the knowledge base never reach the repository
• Writers wait on a developer to fix a single typo in the repo
• Nobody is quite sure which version is current

With every release the copies drift further apart, until customers are following steps that no longer match the product.

Document360 Lotus replaces two copies with one source of truth and two ways to edit it. Developers keep committing in GitHub. Writers and product managers keep editing in Document360. Lotus syncs every change in both directions, so the repository and the knowledge base stay aligned, release after release.

If your team spends time reconciling docs instead of improving them, join the waitlist for early access: [waitlist link]

#DocsAsCode #Documentation #DeveloperExperience #KnowledgeManagement`,
    x: [
      'Two copies of every doc: one in GitHub, one in your knowledge base. Developer updates retyped by hand. Knowledge base edits that never reach the repo. Every release, they drift further apart.',
      'Document360 Lotus replaces two copies with one source of truth, synced both ways between GitHub and Document360. Join the waitlist: [waitlist link] #DocsAsCode',
    ],
  },
  {
    n: 3, date: '6 December', theme: 'Two-way GitHub sync, in practice', outcome: 'Changes flow both ways, from any repository, branch and folder', img: 'adc1', vis: 'C1 · Your GitHub sync, now in both directions',
    li: `Docs as code. GitHub and Document360, synced both ways. Here is what that means in practice.

When a developer commits a change to a Markdown file in GitHub, Document360 Lotus picks it up and updates the matching article in Document360.

When a writer publishes an edit in Document360, Lotus writes it back to the repository as a commit, credited to the person who made it.

A few details that matter to engineering teams:

→ Connect any repository on GitHub.com, any branch and any docs folder, including documentation that sits in a subfolder next to the code
→ Authorize GitHub and install the Document360 GitHub App in one guided flow
→ Folders become categories and Markdown files become articles, so your repository structure is your knowledge base structure
→ The editor always shows the sync status, so everyone can see whether an article is in sync or has incoming changes from GitHub

For teams on the existing one-way GitHub extension, this is the change you have asked for: edits made in Document360 no longer stop short of your repository.

Join the waitlist for early access: [waitlist link]

#GitHub #DocsAsCode #DevOps #TechnicalWriting`,
    x: [
      'Commit in GitHub, and the article updates in Document360. Publish in Document360, and it lands in GitHub as a commit. That is two-way sync with Document360 Lotus.',
      'Connect any GitHub.com repository, branch and docs folder. Folders become categories, Markdown files become articles. Early access: [waitlist link] #DocsAsCode',
    ],
  },
  {
    n: 4, date: '8 December', theme: 'Bring your repo: d360.json and your coding agent', outcome: 'Existing Markdown becomes a knowledge base in minutes', img: 'adc5', vis: 'C5 · Set up in minutes, not sprints',
    li: `Setting up docs as code used to take a sprint. With Document360 Lotus, it takes a prompt.

Lotus reads your repository through a small file called d360.json. It maps each folder to a Document360 category and each Markdown file to an article, keeping the order you already use. Your repository's structure becomes your knowledge base's structure, with nothing to rebuild by hand.

No d360.json yet? Lotus gives you a ready-made prompt. Paste it into Claude Code, Cursor or Codex, and your coding agent creates the file and commits it to your branch. Re-check in Document360, and you are ready for the first sync.

That first sync is validated step by step. If a file can't be imported, Lotus lists it with the line and the reason, plus a prompt your coding agent can use to fix it. Starting from scratch? Choose a template project, and Lotus commits a ready-made docs structure to your repository.

The outcome: your existing Markdown becomes a complete, searchable Document360 knowledge base in minutes, without moving a single file out of GitHub.

Join the waitlist: [waitlist link]

#AI #DeveloperTools #DocsAsCode #GitHub`,
    x: [
      'Docs as code setup, in one prompt. Document360 Lotus maps your repo with d360.json: folders become categories, Markdown files become articles.',
      'No d360.json yet? Paste the Lotus prompt into Claude Code, Cursor or Codex. Your agent writes and commits it, and your knowledge base is ready to sync. [waitlist link] #DocsAsCode',
    ],
  },
  {
    n: 5, date: '10 December', theme: 'The whole team contributes', outcome: 'Writers and PMs maintain docs in GitHub without Git', img: 'adw2', vis: 'W2 · Contribute without a GitHub account',
    li: `Docs as code has always had one catch: it works best for the people who already live in Git.

Technical writers wait on developers to merge a small fix. Product managers stop contributing because a pull request feels like too much process for a single paragraph. Documentation ends up owned by whoever is most comfortable with the command line, not by the people closest to the customer.

Document360 Lotus keeps your docs in GitHub and opens them up to the whole team:

→ Writers and product managers edit in the Document360 editor, with no Git knowledge and no GitHub account required
→ What each person can do follows their Document360 role, so permissions stay where you already manage them
→ When they publish, Lotus lists the pending changes in one dialog and commits them to GitHub
→ Developers see every update in the repository, in the workflow they already use

The result is documentation maintained by everyone who knows the product, while the repository stays the single source of truth.

Join the waitlist for early access: [waitlist link]

#TechnicalWriting #ProductManagement #DocsAsCode #Documentation`,
    x: [
      'Your docs live in GitHub. Your writers and product managers should not need a GitHub account to improve them.',
      'With Document360 Lotus they edit in Document360, permissions follow their Document360 role, and every publish is committed to GitHub. Join the waitlist: [waitlist link] #TechnicalWriting',
    ],
  },
  {
    n: 6, date: '12 December', theme: 'Conflicts, handled with confidence', outcome: 'Developers and writers work in parallel, and nothing is lost', img: 'adc2', vis: 'C2 · Concurrent edits, resolved with clarity',
    li: `What happens when a developer and a writer change the same article at the same time?

In most setups, the latest change quietly overwrites the other, and nobody notices until a customer does.

Document360 Lotus never silently overwrites either side:

1. Lotus detects the conflict. When a GitHub commit and a Document360 edit change the same article, it is flagged instead of picking a winner.
2. You see both versions side by side. Only the changed blocks are shown, with the GitHub version next to the Document360 version.
3. You choose and resolve. Keep the GitHub version, keep yours, or keep both, then mark the article resolved.

While someone is resolving an article, it is locked for others, and saving and publishing stay paused until it is resolved. Every decision is deliberate, and every change is accounted for.

The outcome: developers and writers work in parallel, with full confidence that nothing is lost.

Join the waitlist: [waitlist link]

#DocsAsCode #Collaboration #Documentation #GitHub`,
    x: [
      'Same article changed in GitHub and in Document360? Document360 Lotus never silently overwrites either side.',
      'It flags the conflict, shows only the changed blocks side by side, and lets you keep the GitHub version, yours, or both. Nothing is lost. [waitlist link] #DocsAsCode',
    ],
  },
  {
    n: 7, date: '14 December', theme: 'Early access opens', outcome: 'What teams can do from day one', img: 'adc6', vis: 'C6 · Early access for Document360 customers',
    li: `Early access to Document360 Lotus opens today. 🪷

Docs as code. GitHub and Document360, synced both ways.

Over the past two weeks we have shared how Lotus works. Here is what teams in early access can do from day one:

→ Create a Lotus project and connect a GitHub.com repository, branch and docs folder
→ Generate d360.json with their coding agent, or start from a template project
→ Edit in GitHub or in Document360, with every change synced both ways
→ Review pending changes and publish them to GitHub as a single commit
→ Resolve conflicts side by side, without losing either version

Branches, pull requests and Merge & publish in the editor arrive with general availability, planned for January 2027.

Lotus is a new project type, so existing Document360 projects keep working exactly as they do today.

We are inviting teams from the waitlist in stages. If you are not on it yet, join now and our team will be in touch as places open: [waitlist link]

#DocsAsCode #Documentation #GitHub #EarlyAccess #ProductLaunch`,
    x: [
      'Early access to Document360 Lotus opens today 🪷 Docs as code. GitHub and Document360, synced both ways.',
      'Connect a GitHub repo, set up with your coding agent, edit on either side, publish as one commit, and resolve conflicts side by side. Invites go out in stages: [waitlist link]',
    ],
  },
  {
    n: 8, date: '16 December', theme: 'Who Lotus is for', outcome: 'One release, a clear outcome for every role', img: 'adw6', vis: 'W6 · One source of truth for every release',
    li: `A question we have heard often since announcing Document360 Lotus: who is it for?

For developers: keep writing documentation in Markdown, in your repository, next to the code. Your Git workflow stays exactly as it is.

For technical writers: work in a full documentation editor, publish with confidence, and see your changes reach GitHub without touching the command line.

For product managers: update release notes and feature articles yourself, without waiting for an engineering cycle.

For Document360 customers on the one-way GitHub extension: gain the second direction. Edits made in Document360 are committed back to your repository.

For documentation leaders: one source of truth, a credited record of every change, and a knowledge base that matches the product on every release.

Lotus works with repositories on GitHub.com, keeps your documentation in your own repository, and runs as a new project type alongside your existing projects.

Early access is rolling out to teams on the waitlist: [waitlist link]

#DocsAsCode #TechnicalWriting #ProductManagement #GitHub`,
    x: [
      'Who is Document360 Lotus for? Developers who want docs in the repo. Writers who want a real editor. Product managers who want to ship release notes themselves.',
      'And customers on the one-way GitHub extension who need the second direction. Docs as code. GitHub and Document360, synced both ways. [waitlist link] #DocsAsCode',
    ],
  },
];

// X posts must fit in 280 characters (a link counts as 23)
for (const p of POSTS) for (const t of p.x) {
  const len = t.replace('[waitlist link]', 'x'.repeat(23)).length;
  must(len <= 280, `X post ${p.n} is ${len} chars: ${t}`);
}

const quote = t => t.split('\n').map(l => (l ? '> ' + l : '>')).join('\n');
let SHOUT = `## Social media launch series: 8 posts from the Document360 handle

Eight posts that launch Document360 Lotus and build the waitlist before and after early access opens on 14 December. Every post leads with the core message, **Docs as code. GitHub and Document360, synced both ways**, then covers a different outcome so the series never repeats itself. Each post has a long-form LinkedIn version, a two-part X thread and a matching visual from the paid ad sets.

**Schedule:** every two days from 2 December, ending two days after early access opens. Post from the Document360 company page and the Document360 X account, and link to the waitlist every time.

| # | Date | Theme | Outcome it shows | Visual |
| --- | --- | --- | --- | --- |
${POSTS.map(p => `| ${p.n} | ${p.date.replace(' December', ' Dec')} | ${p.theme} | ${p.outcome} | ${p.vis} |`).join('\n')}

Replace \`[waitlist link]\` with the tracked waitlist URL for each channel, for example \`${WAITLIST}?utm_source=linkedin&utm_medium=organic&utm_campaign=lotus_launch_series&utm_content=post1\`. The visuals are in \`assets/ads/customers\` (C) and \`assets/ads/writers-pms\` (W).
`;
for (const p of POSTS) {
  SHOUT += `
### Post ${p.n} · ${p.date} · ${p.theme}

**Outcome:** ${p.outcome}. **Visual:** ${p.vis}

![${p.vis}](img:${p.img})

**LinkedIn**

${quote(p.li)}

**X (two-post thread)**

${quote('1/ ' + p.x[0])}

${quote('2/ ' + p.x[1])}
`;
}
SHOUT += `
### Rules for every post

- Lead with the core message, then one outcome. Keep the tone professional: state the pain point, then the result.
- Say GitHub repositories only (GitHub.com). Don't mention GitLab, Bitbucket or GitHub Enterprise Server.
- Don't promise branches, pull requests or Merge & publish in the editor at early access; they arrive at general availability (planned for January 2027).
- Lotus is a new project type. Never suggest existing projects are converted.
- Don't name or criticise competitors.
- Reply to every comment within a day; route product questions to the reply bank in the launch playbook.
`;

// ------------------------------------------------------------------ customer email notes
const NL_CUST = `| Field | Copy |
| --- | --- |
| Audience | Existing customers, including teams on the one-way GitHub extension |
| Subject line | Two-way GitHub sync is coming to Document360 |
| Alt subject | From one-way to two-way GitHub sync: Document360 Lotus |
| Preheader | Introducing Document360 Lotus. We are shortlisting a few customers for early access. |
| CTA | Join the waitlist → ${WAITLIST} (\`utm_content=customers_button\`) |
| Under the button | Your current projects and the one-way GitHub extension keep working as they do today. |
| Sign-off | Thanks, The Document360 team |

## Approach

A short, plain product update, not a campaign email. It tells customers what has changed, shows the difference in one table, and invites them to the waitlist.

## The email

**From one-way to two-way GitHub sync**

Hi {first name},

Until now, the Document360 GitHub extension has worked in one direction. Markdown from your repository is imported into Document360, but edits made in Document360 do not go back to GitHub.

With **Document360 Lotus**, we are launching two-way sync. Developers keep committing in GitHub, your writers and product managers keep editing in Document360, and every change is synced in both directions.

**What you can expect**

| | GitHub extension today | With Document360 Lotus |
| --- | --- | --- |
| Sync direction | GitHub to Document360 only | Both ways, GitHub ⇄ Document360 |
| Edits made in Document360 | Stay in Document360 | Committed back to GitHub when published |
| Same article changed in both places | One change can overwrite the other | Flagged, with both versions side by side |
| Who needs GitHub access | Anyone updating the source files | Only developers; writers work in Document360 |
| Your existing projects | Continue with one-way sync | Stay as they are; Lotus is a new project type |

As a Document360 customer, you have priority on the waitlist. We are already shortlisting a small group of customers for early access.

If you are interested, join the waitlist and our team will get back to you.

**[Join the waitlist →]**

Thanks,
The Document360 team

**Before sending:** open the HTML with the button above and import it into Ortto. Only the Document360 Lotus logo loads from this site (\`/assets/brand/document360-lotus-lockup.png\`); upload it to Ortto and swap the \`src\` if you prefer. The greeting and footer merge tags are already in place. The full email preview is below.
`;

function setMd(id, text) {
  const open = `<script type="text/plain" id="md-${id}">`;
  const s = h.indexOf(open); must(s > -1, 'md ' + id);
  const e = h.indexOf('</script>', s);
  h = h.slice(0, s + open.length) + text + h.slice(e);
}
setMd('shoutouts', SHOUT);
setMd('nl-customers', NL_CUST);

// ------------------------------------------------------------------ cards, titles, schedule
const SUMS = {
  'shoutouts': 'Eight long-form launch posts, every two days from 2 December. Each covers a different Lotus outcome, with a LinkedIn post, a two-part X thread and a matching visual.',
  'nl-customers': 'A short product update: the GitHub extension has been one-way, Lotus makes it two-way. One comparison table, then a priority invitation to the waitlist.',
};
{
  const aStart = h.indexOf('ASSETS = [') + 9;
  let d = 0, aEnd = 0;
  for (let k = aStart; k < h.length; k++) { if (h[k] === '[') d++; else if (h[k] === ']') { d--; if (!d) { aEnd = k + 1; break; } } }
  const ASSETS = JSON.parse(h.slice(aStart, aEnd));
  for (const a of ASSETS) {
    if (SUMS[a.id]) a.summary = SUMS[a.id];
    if (a.id === 'shoutouts') a.title = NEW_TITLE;
  }
  h = h.slice(0, aStart) + JSON.stringify(ASSETS).replace(/":/g, '": ').replace(/,"/g, ', "') + h.slice(aEnd);
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  for (const a of ASSETS.filter(x => SUMS[x.id])) {
    const s = h.indexOf(`<article class="card" data-id="${a.id}"`); must(s > -1, 'card ' + a.id);
    const e = h.indexOf('</article>', s) + 10;
    let c = h.slice(s, e);
    c = c.replace(/<p class="sum">[\s\S]*?<\/p>/, `<p class="sum">${esc(a.summary)}</p>`);
    c = c.split(OLD_TITLE).join(NEW_TITLE);
    c = c.replace(/data-search="[^"]*"/, `data-search="${esc([a.title, a.summary, a.channel, a.audience, a.catLabel].join(' ').toLowerCase())}"`);
    h = h.slice(0, s) + c + h.slice(e);
  }
}
// Schedule row and any other remaining label
h = h.split(OLD_TITLE).join(NEW_TITLE);

// ------------------------------------------------------------------ images
{
  const iStart = h.indexOf('var IMGS = {') + 11;
  let depth = 0, iEnd = 0;
  for (let k = iStart; k < h.length; k++) { if (h[k] === '{') depth++; else if (h[k] === '}') { depth--; if (!depth) { iEnd = k + 1; break; } } }
  const IMGS = JSON.parse(h.slice(iStart, iEnd));
  const uri = p => 'data:image/jpeg;base64,' + fs.readFileSync(p).toString('base64');
  for (const k of ['nlcust', 'nlcust_thumb']) IMGS[k] = uri(path.join(IMG, k + '.jpg'));
  for (const p of POSTS) must(IMGS[p.img], 'image key ' + p.img);
  h = h.slice(0, iStart) + JSON.stringify(IMGS).replace(/":"/g, '": "').replace(/","/g, '", "') + h.slice(iEnd);
}

must(!h.includes(OLD_TITLE), 'old title left');
fs.writeFileSync(IDX, crlf ? h.replace(/\n/g, '\r\n') : h);

// Mirror into source/content
const cdir = path.join(ROOT, 'source', 'content');
fs.writeFileSync(path.join(cdir, 'shoutouts.md'), SHOUT);
fs.writeFileSync(path.join(cdir, 'nl-customers.md'), NL_CUST);
const rp = path.join(ROOT, 'README.md');
const r = fs.readFileSync(rp, 'utf8');
if (r.includes(OLD_TITLE)) fs.writeFileSync(rp, r.split(OLD_TITLE).join(NEW_TITLE));
console.log('done');
