// v10: Employee advocacy. Ten LinkedIn posts for Sales, CSMs and Marketing to share from their own
// profiles, with a posting calendar and a matching banner for each. Adds a new "Employee advocacy"
// category (filter chip), a card, a schedule row and the markdown. Also refreshes every filter-chip count.
// Run from the repo root:  node source/build/patch_v10.js
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const IDX = path.join(ROOT, 'index.html');
const ID = 'advocacy';
const CAT = 'advocacy';
const CAT_LABEL = 'Employee advocacy';
const TITLE = 'Employee advocacy: 10 posts for Sales, CSMs and Marketing';

function must(c, m) { if (!c) { console.error('FAILED: ' + m); process.exit(1); } }
const quote = t => t.split('\n').map(l => (l ? '> ' + l : '>')).join('\n');

const POSTS = [
  { id: 'S1', team: 'Sales', title: 'The question I hear most', date: '5 Jan 2027', img: 'adl3', banner: 'L3', text:
`The question I hear most on calls with engineering teams: "Can our writers edit the docs without learning Git?"

Until now, my honest answer was "sort of."

In mid-January we're launching Document360 Lotus in Beta. Your docs live in a GitHub repository and stay in sync with Document360 in both directions. Developers keep their Markdown and pull requests. Writers and PMs edit in the Document360 editor, with no GitHub account needed.

If your team keeps two copies of the same docs, I'd love to show you how it works.

Join the waitlist: [waitlist link]

#DocsAsCode #Documentation #GitHub` },
  { id: 'S2', team: 'Sales', title: 'Run the two-copies audit', date: '7 Jan 2027', img: 'adc9', banner: 'C9', text:
`A quick audit you can run today: open your GitHub docs folder and your help center side by side. Pick one article. Do they match?

For most teams I talk to, they don't. One copy gets updated with the release. The other gets updated when someone remembers.

Document360 Lotus fixes that at the source: one set of docs, synced both ways between GitHub and Document360. Edit on either side and the change lands on both.

It launches in Beta in mid-January. Happy to walk anyone through it: [waitlist link]

#DocsAsCode #KnowledgeBase #TechnicalWriting` },
  { id: 'S3', team: 'Sales', title: 'We’re live today', date: 'Launch day', img: 'adl2', banner: 'L2', text:
`Today's the day: Document360 Lotus is live on Product Hunt.

It's docs as code for the whole team. GitHub and Document360, synced both ways. Developers commit, writers edit, and every change shows up on both sides.

In every demo so far, the moment that lands is the same: someone edits an article in Document360 and watches the commit appear in GitHub.

Take a look and tell us what you think. Link in the first comment.

#ProductHunt #DocsAsCode #GitHub` },
  { id: 'C1', team: 'CSMs', title: 'Two-way sync is coming', date: '5 Jan 2027', img: 'adc1', banner: 'C1', text:
`To the Document360 customers who've asked me for two-way GitHub sync: it's coming this month.

Today's GitHub extension syncs one way, from your main branch. Document360 Lotus is a new project type that syncs both ways, on any branch, with conflicts handled right in the editor.

Your existing projects keep working exactly as they do today. When you're ready, you create a Lotus project and connect your repository.

Beta opens in mid-January. Message me and I'll help you get set up: [waitlist link]

#Document360 #DocsAsCode #GitHub` },
  { id: 'C2', team: 'CSMs', title: 'What I hear from customers', date: '7 Jan 2027', img: 'adc3', banner: 'C3', text:
`Three things I hear from customers again and again about docs and GitHub:

1. Our developers won't leave GitHub.
2. Our writers don't want to learn Git.
3. Nobody wants to copy docs between the two.

Document360 Lotus is built for exactly that. Developers stay in GitHub. Writers stay in Document360. Lotus keeps both in sync, both ways. And when two people change the same section, you compare them side by side and choose what to keep.

Beta launches in mid-January. If this sounds like your team, let's talk: [waitlist link]

#CustomerSuccess #DocsAsCode #KnowledgeBase` },
  { id: 'C3', team: 'CSMs', title: 'Let me set up your first project', date: 'Launch day', img: 'adc5', banner: 'C5', text:
`Document360 Lotus is live on Product Hunt today.

As a CSM, the part I'm most excited about isn't the sync itself. It's that nobody on the docs team gets left out. Writers publish from the editor, every pending change goes to GitHub in one reviewed commit, and developers keep working in the repo.

If you're a Document360 customer with docs in GitHub, I'd love to help you set up your first Lotus project. Have a look and share your feedback. Link in the first comment.

#ProductHunt #Document360 #DocsAsCode` },
  { id: 'M1', team: 'Marketing', title: 'We stopped choosing', date: '22 Dec 2026', img: 'adl1', banner: 'L1', text:
`For years, docs as code meant a choice. Keep docs in Git and lose everyone who doesn't use it. Or keep them in a knowledge base and lose the developers.

We stopped choosing.

Document360 Lotus syncs your GitHub repository and Document360 in both directions, so developers and writers work on the same docs, in the tools they already use.

Beta launches on Product Hunt in mid-January. Get early access: [waitlist link]

#DocsAsCode #Documentation #DevRel` },
  { id: 'M2', team: 'Marketing', title: 'Agent-ready setup', date: '6 Jan 2027', img: 'adl9', banner: 'L9', text:
`My favourite small detail in Document360 Lotus: setup is agent-ready.

Lotus reads one config file in your repository, d360.json. Instead of a setup guide, Lotus hands you a prompt for your coding agent, and the agent writes the file. If a sync ever fails, you get the file and line, plus a fix prompt for the agent.

Small thing. Saves a lot of back-and-forth.

Lotus launches in Beta in mid-January: [waitlist link]

#AI #DocsAsCode #DeveloperExperience` },
  { id: 'M3', team: 'Marketing', title: 'Conflicts without the terminal', date: '8 Jan 2027', img: 'adl8', banner: 'L8', text:
`Merge conflicts are where docs as code loses non-developers.

In Document360 Lotus, a conflict looks like this: both versions side by side, block by block. Keep inbound, keep yours, or keep both. No merge markers. No terminal.

It's one of the reasons we think docs as code is finally ready for the whole team.

Beta launches in mid-January: [waitlist link]

#TechnicalWriting #DocsAsCode #GitHub` },
  { id: 'M4', team: 'Marketing', title: 'We’re live on Product Hunt', date: 'Launch day', img: 'adc2', banner: 'C2', text:
`We're live on Product Hunt!

Document360 Lotus brings docs as code to the whole team: GitHub and Document360, synced both ways.

- Developers commit in GitHub
- Writers edit in Document360, no GitHub account needed
- Every change lands on both sides

The team is in the comments all day. Come say hi, ask us anything, and tell us what we should build next. Link in the first comment.

#ProductHunt #DocsAsCode #Documentation` },
];

const TEAM_INTRO = {
  Sales: 'Angle: the buyer’s problem, in the words prospects use on calls.',
  CSMs: 'Angle: reassurance for existing customers, especially teams on the one-way GitHub extension.',
  Marketing: 'Angle: the category story and the product details that make Lotus different.',
};

const cal = POSTS.map(p => `| ${p.id} | ${p.team} | ${p.title} | ${p.date} | ${p.banner} |`).join('\n');
const teams = ['Sales', 'CSMs', 'Marketing'].map(t => {
  const ps = POSTS.filter(p => p.team === t);
  return `## ${t}: ${ps.length} posts\n\n${TEAM_INTRO[t]}\n\n` + ps.map(p =>
    `### ${p.id}. ${p.title}\n\n**Post on:** ${p.date} · **Attach:** banner ${p.banner} from the Paid social card\n\n${quote(p.text)}\n\n![Banner ${p.banner}](img:${p.img})`
  ).join('\n\n');
}).join('\n\n');

const MD = `## Employee advocacy: 10 posts for Sales, CSMs and Marketing

Ten ready-to-post LinkedIn updates for people outside the leadership group to share from their own profiles: three for Sales, three for CSMs and four for Marketing. Each one has a different angle, so the posts don't read like copies in the same feeds. In the POEM plan this is **Owned** media (we write it, our people post it) that turns into **Earned** reach when their networks react and share.

## Posting calendar

| # | Team | Post | Date | Banner |
| --- | --- | --- | --- | --- |
${cal}

**Launch-day posts** go up after Saravana's post, through the day, so the Product Hunt page stays busy. Check the launch-day run of show for the slots.

## Before you post

- **Make it yours.** Change the first line, or add one sentence from your own work. A post in your own voice reaches more people than a copied one.
- **Links:** before launch, use the waitlist page, https://document360v2.wpengine.com/docs-as-code/, with \`utm_source=linkedin&utm_medium=employee&utm_campaign=lotus-waitlist&utm_content=<post id>\`, for example \`utm_content=s1\`. On launch day, put the Product Hunt link in the first comment.
- **Never ask for upvotes.** Ask people to take a look and share feedback. Product Hunt discounts votes that come from direct asks.
- **Say it right:** Document360 Lotus, **Beta**, **GitHub** only. Lotus is a new project type, so don't promise to convert existing projects.
- **Attach the banner** named under each post. All 20 banners are in the Paid social card.
- **Reply to every comment** on your post on the day you post it.

${teams}
`;

// ---------------------------------------------------------------- write into the command center
let h = fs.readFileSync(IDX, 'utf8');
const crlf = h.includes('\r\n');
if (crlf) h = h.replace(/\r\n/g, '\n');
const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const asset = {
  id: ID, title: TITLE, cat: CAT, catLabel: CAT_LABEL, phase: 'warm', phaseLabel: 'Warm the crowd',
  channel: 'LinkedIn (employees’ own profiles)', audience: 'Sales, CSMs and Marketing networks',
  summary: 'Ten ready-to-post LinkedIn updates for Sales, CSMs and Marketing, each with its own angle, a posting date from 22 December to launch day, and a matching banner.',
  link: null, linkLabel: null, img: 'adc9', date: '2026-12-22', dateLabel: 'From 22 Dec 2026',
};

// ASSETS: insert after the leadership posts so the people-led channels sit together
const aStart = h.indexOf('ASSETS = [') + 9;
let d = 0, aEnd = 0;
for (let k = aStart; k < h.length; k++) { if (h[k] === '[') d++; else if (h[k] === ']') { d--; if (!d) { aEnd = k + 1; break; } } }
let ASSETS = JSON.parse(h.slice(aStart, aEnd)).filter(a => a.id !== ID);
const at = ASSETS.findIndex(a => a.id === 'linkedin-groups'); must(at > -1, 'linkedin-groups asset');
ASSETS.splice(at + 1, 0, asset);
h = h.slice(0, aStart) + JSON.stringify(ASSETS).replace(/":/g, '": ').replace(/,"/g, ', "') + h.slice(aEnd);

// markdown block
const open = `<script type="text/plain" id="md-${ID}">`;
if (h.includes(open)) {
  const s = h.indexOf(open), e = h.indexOf('</script>', s);
  h = h.slice(0, s + open.length) + MD + h.slice(e);
} else {
  const ref = h.indexOf('<script type="text/plain" id="md-ph-launch">'); must(ref > -1, 'md ph-launch');
  h = h.slice(0, ref) + open + MD + '</script>' + h.slice(ref);
}

const removeBlock = (startMark, endMark) => {
  const s = h.indexOf(startMark); if (s < 0) return;
  const e = h.indexOf(endMark, s) + endMark.length; h = h.slice(0, s) + h.slice(e);
};
{ // the card is inserted as '\n' + card right after the previous card's </article>; remove exactly that
  const s = h.indexOf(`<article class="card" data-id="${ID}"`);
  if (s > -1) { const e = h.indexOf('</article>', s) + 10; h = h.slice(0, h[s - 1] === '\n' ? s - 1 : s) + h.slice(e); }
}
removeBlock(`<li class="sc-row" data-id="${ID}"`, '</li>');

// card: cloned from the LinkedIn group posts card, placed right after it
const ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.2A5 5 0 0 1 21.5 19v1"/></svg>';
{
  const s = h.indexOf('<article class="card" data-id="linkedin-groups"'); must(s > -1, 'card linkedin-groups');
  const e = h.indexOf('</article>', s) + 10;
  let c = h.slice(s, e).split('linkedin-groups').join(ID)
    .replace(/data-status="[^"]*"/, 'data-status="not_started"')
    .replace(/data-cat="[^"]*"/, `data-cat="${CAT}"`)
    .replace(/data-search="[^"]*"/, `data-search="${esc([TITLE, asset.summary, asset.channel, asset.audience, CAT_LABEL].join(' ').toLowerCase())}"`)
    .replace(/<h3>[\s\S]*?<\/h3>/, `<h3>${esc(TITLE)}</h3>`)
    .replace(/<p class="sum">[\s\S]*?<\/p>/, `<p class="sum">${esc(asset.summary)}</p>`)
    .replace(/<dl class="facts">[\s\S]*?<\/dl>/, `<dl class="facts"><div><dt>Channel</dt><dd>${esc(asset.channel)}</dd></div><div><dt>Audience</dt><dd>${esc(asset.audience)}</dd></div></dl>`)
    .replace(/aria-label="View full resource: [^"]*"/g, `aria-label="View full resource: ${esc(TITLE)}"`)
    .replace(/aria-label="Notes for [^"]*"/g, `aria-label="Notes for ${esc(TITLE)}"`)
    .replace(/<a class="ext"[\s\S]*?<\/a>/, '')
    .replace(/<span class="cat cat-on-img">[\s\S]*?<\/span><\/span>/, `<span class="cat cat-on-img">${ICON}<span>${CAT_LABEL}</span></span>`)
    .replace(/<span class="date-tag[^"]*">([\s\S]*?<\/svg>)[^<]*/, (_, a) => `<span class="date-tag">${a}${asset.dateLabel}`);
  if (/<img data-img="[^"]*"/.test(c)) c = c.replace(/<img data-img="[^"]*"/, `<img data-img="${asset.img}"`);
  else c = c.replace(/(<button class="thumb"[^>]*>)/, `$1<img data-img="${asset.img}" alt="" loading="lazy">`);
  must(c.includes(`data-img="${asset.img}"`) && c.includes(CAT_LABEL), 'card thumbnail and label');
  h = h.slice(0, e) + '\n' + c + h.slice(e);
}

// schedule row, in date order
{
  const later = ASSETS.filter(a => a.date && a.date > asset.date && h.includes(`<li class="sc-row" data-id="${a.id}"`))
    .sort((a, b) => a.date.localeCompare(b.date));
  must(later.length, 'later schedule row');
  const row = `<li class="sc-row" data-id="${ID}"><span class="sc-date">${asset.dateLabel}</span><button class="sc-title" type="button" data-open="${ID}">${esc(TITLE)}</button><span class="sc-st" data-sc="${ID}">Not started</span></li>`;
  const p = h.indexOf(`<li class="sc-row" data-id="${later[0].id}"`);
  h = h.slice(0, p) + row + h.slice(p);
}

// icon for the modal header
if (!h.includes(`var ICONS = {"${CAT}":`) && !h.includes(`, "${CAT}": "<svg`)) {
  const k = h.indexOf('var ICONS = {'); must(k > -1, 'ICONS map');
  const icon16 = ICON.replace('width="15" height="15"', 'width="16" height="16"');
  h = h.slice(0, k + 13) + `${JSON.stringify(CAT)}: ${JSON.stringify(icon16)}, ` + h.slice(k + 13);
}

// filter chip for the new category, then refresh every chip count from the cards on the page
if (!h.includes(`data-cat-filter="${CAT}"`)) {
  const ref = h.indexOf('<button class="chip" type="button" data-cat-filter="influencers"'); must(ref > -1, 'influencers chip');
  const end = h.indexOf('</button>', ref) + 9;
  h = h.slice(0, end) + `<button class="chip" type="button" data-cat-filter="${CAT}" aria-pressed="false">${CAT_LABEL}<span>0</span></button>` + h.slice(end);
}
const cards = [...h.matchAll(/<article class="card" data-id="[^"]*" data-status="[^"]*" data-cat="([^"]*)"/g)].map(m => m[1]);
h = h.replace(/(<button class="chip" type="button" data-cat-filter="([^"]*)" aria-pressed="[^"]*">[^<]*<span>)\d+(<\/span>)/g,
  (_, a, cat, b) => a + (cat === 'all' ? cards.length : cards.filter(x => x === cat).length) + b);

// hero stat: total launch assets
must(/<div class="kpi"><b>\d+<\/b><span>launch assets, all updated<\/span><\/div>/.test(h), 'hero asset count');
h = h.replace(/(<div class="kpi"><b>)\d+(<\/b><span>launch assets, all updated<\/span><\/div>)/, `$1${cards.length}$2`);

fs.writeFileSync(IDX, crlf ? h.replace(/\n/g, '\r\n') : h);
fs.writeFileSync(path.join(ROOT, 'source', 'content', `${ID}.md`), MD);
console.log('done:', POSTS.length, 'posts;', cards.length, 'cards; longest post', Math.max(...POSTS.map(p => p.text.length)), 'chars');
