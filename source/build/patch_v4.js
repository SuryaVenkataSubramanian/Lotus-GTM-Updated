// Applies the v4 updates to the command center (index.html):
// new newsletters, two ad sets, the Document360 Lotus lockup in asset mockups, and the waitlist link.
// Run from the repo root after build_v4.py:  node source/build/patch_v4.js
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const IDX = path.join(ROOT, 'index.html');
const IMG = path.join(ROOT, 'source', 'images');
const BRAND = path.join(ROOT, 'assets', 'brand');
const WAITLIST = 'https://document360v2.wpengine.com/docs-as-code/';
let h = fs.readFileSync(IDX, 'utf8');
const crlf = h.includes('\r\n');
if (crlf) h = h.replace(/\r\n/g, '\n');

function must(cond, msg) { if (!cond) { console.error('FAILED: ' + msg); process.exit(1); } }
function replaceOnce(from, to, label) {
  const n = h.split(from).length - 1;
  must(n === 1, `${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
}

// ---------------------------------------------------------------- markdown blocks
function getMd(id) {
  const open = `<script type="text/plain" id="md-${id}">`;
  const s = h.indexOf(open); must(s > -1, 'md ' + id);
  const e = h.indexOf('</script>', s);
  return { s: s + open.length, e, text: h.slice(s + open.length, e) };
}
function setMd(id, text) { const m = getMd(id); h = h.slice(0, m.s) + text + h.slice(m.e); }

const NL_CUST = `| Field | Copy |
| --- | --- |
| Audience | Existing customers |
| Subject line | Your docs in GitHub. Your team in Document360. Finally in sync. |
| Alt subject | Early access for customers: Document360 Lotus (Beta) |
| Preheader | Two copies of every doc, or one doc synced both ways. Document360 Lotus is opening to customers first. |
| CTA | Join the waitlist → ${WAITLIST} (\`utm_content=customers_hero\` / \`customers_footer\`) |
| Under the button | Be among the first customers to experience it. Early access spots are limited. |

## How the email flows

It follows the structure of the Eddy AI Search email for legacy customers, in the look of the Lotus waitlist page: dark hero, Lotus purple to pink gradient, lavender background.

1. **Header:** the Document360 Lotus logo and "Docs as code. Synced both ways."
2. **Hero banner:** "Docs as code. Synced both ways." with the Lotus mascot and the GitHub ⇄ Document360 sync pill.
3. **Story:** one help article living in two places, then the quote: "Now picture one doc. Developers commit in GitHub, writers edit in Document360, and every change lands on both sides."
4. **The difference, side by side:** "Copying docs across, versus syncing them both ways", a five-row comparison of two copies today against Document360 Lotus.
5. **Product shot:** the Review conflicts screen.
6. **Three things worth knowing:** any repo and any branch; your coding agent writes d360.json; conflicts resolved like a document.
7. **Early access band:** "Knowledge base and GitHub, finally in sync." It says Lotus is a new project type, so current projects stay as they are, then the Join the waitlist button.
8. **Footer:** email preference and unsubscribe links.

**Before sending:** open the HTML with the button above and import it into Ortto. Its images load from this site (\`/newsletters/img/\` and \`/assets/brand/\`). To serve them from Ortto instead, upload \`hero-customers.png\`, \`product-customers.png\`, \`document360-lotus-lockup.png\` and \`lotus-mascot-512.png\`, then swap each image \`src\`. The greeting and footer merge tags are already in place. The full email preview is below.
`;

const NL_LEADS = `| Field | Copy |
| --- | --- |
| Audience | Free trial and demo request leads from earlier months who didn't buy |
| Subject line | You looked at Document360. Here's what's new: docs as code. |
| Alt subject | Keep your docs in GitHub. Give your whole team a real editor. |
| Preheader | Keep your docs in GitHub and give your whole team a real editor. Document360 Lotus syncs both ways. |
| CTA | Join the waitlist → ${WAITLIST} (\`utm_content=leads_hero\` / \`leads_footer\`) |
| Under the button | Be among the first to experience it. Early access spots are limited. |

## Why this audience

These people tried Document360 or asked for a demo, then stayed with docs in a repo or went elsewhere. For engineering-led teams, the usual blocker was choosing between GitHub and a knowledge base. This email reopens the conversation with the one thing that changed: they no longer have to choose.

## How the email flows

The same structure as the customer email, in the Lotus waitlist page look.

1. **Header:** the Document360 Lotus logo and "Docs as code. Synced both ways."
2. **Hero banner:** "Keep docs in GitHub. Edit them anywhere."
3. **Story:** the fork in the road between GitHub and a knowledge base, then the quote: "Now you don't have to pick."
4. **The difference, side by side:** "Docs in a repo alone, versus docs synced with Document360", five rows from who can edit to what readers get.
5. **Product shot:** a synced article in the Lotus editor.
6. **Three things worth knowing:** set up in minutes; writers don't need a GitHub account; pull requests built in.
7. **Early access band:** "Your docs in GitHub. Your team in Document360." and the Join the waitlist button.
8. **Footer:** email preference and unsubscribe links.

**Before sending:** open the HTML with the button above and import it into Ortto. Its images load from this site; to serve them from Ortto instead, upload \`hero-leads.png\`, \`product-leads.png\`, \`document360-lotus-lockup.png\` and \`lotus-mascot-512.png\` and swap each image \`src\`. Suppress anyone who became a customer since their trial or demo. The full email preview is below.
`;

const ADS = {
  c: [
    ['Already syncing GitHub into Document360? With Document360 Lotus, edits travel back to your repo too.', 'Your GitHub sync now goes both ways', 'Edits in Document360 travel back to your repo as commits.'],
    ['When GitHub and Document360 change the same article, Lotus shows both. Keep either, or both.', 'Same doc, edited twice? You decide.', "Keep GitHub's version, yours, or both, side by side."],
    ['One-way GitHub sync was step one. Document360 Lotus syncs your repo and knowledge base both ways.', 'One-way sync was step one', 'Document360 Lotus keeps GitHub and Document360 in sync, both ways.'],
    ['Branch, open a pull request, then merge and publish without leaving Document360. Try Lotus early.', "Merge the PR. It's live.", 'Branches, pull requests and Merge & publish, right inside Document360.'],
    ['No d360.json yet? Paste our prompt into Claude Code, Cursor or Copilot. It writes the file for you.', 'Your coding agent does the setup', 'Paste one prompt. It writes d360.json for your repo.'],
    ['Document360 Lotus early access opens to customers first. Start a new Lotus project. Spots are limited.', 'Early access is opening to customers', 'Start a Document360 Lotus project. Your current projects stay as they are.'],
  ],
  w: [
    ['Your developers keep docs in GitHub. You keep a real editor. Document360 Lotus syncs both ways.', 'Docs as code, without learning Git', 'Developers stay in GitHub. You stay in a real editor.'],
    ["Writers don't need a GitHub account. Edit in Document360 and Lotus commits the change for you.", 'No GitHub account? No problem.', 'Writers edit in Document360. Lotus handles the commits.'],
    ['Stop chasing developers for doc updates. Every commit in GitHub shows up in Document360.', 'Stop chasing devs for doc updates', 'Every commit in GitHub shows up in Document360, automatically.'],
    ['Review every changed article before you publish, with Auto Fix for SEO descriptions and tags.', 'See every change before you publish', 'A full change list, with Auto Fix for SEO descriptions, tags and related articles.'],
    ['Every commit, pull request and merge, in one audit log. Docs as code with a clear paper trail.', 'Know who changed what, and when', 'Every commit, pull request and merge in one audit log.'],
    ['Developers commit. Writers edit. PMs ship. One source of truth for every release, synced both ways.', 'One source of truth for every release', 'Developers, writers and PMs on the same docs.'],
  ],
};
for (const k of ['c', 'w']) for (const [d] of ADS[k]) must(d.length < 125, 'description too long: ' + d);
const adTable = (k, P) => '| # | Description | Banner headline | Banner subline |\n| --- | --- | --- | --- |\n' +
  ADS[k].map((r, i) => `| ${P}${i + 1} | ${r[0]} | ${r[1]} | ${r[2]} |`).join('\n');
const adImgs = (k, P, folder) => ADS[k].map((r, i) => `**${P}${i + 1}: ${r[1]}**\n\n![${P}${i + 1}: ${r[1]} / ${r[2]}](img:ad${k}${i + 1})`).join('\n\n') +
  `\n\nPNG files: \`assets/ads/${folder}/lotus-ad-${k}1.png\` to \`lotus-ad-${k}6.png\`.`;

const PAID = `## Two premium ad sets, 12 banners

One set for existing customers who use the one-way GitHub extension, one for the new ICP: technical writers and product managers. Every banner is **1200 × 628 px** (LinkedIn, Facebook and X link ads) in the Lotus waitlist page look, and carries the Document360 Lotus logo, an audience tag, the headline, the subline and a "Join the waitlist" button. Dark, light and gradient layouts alternate so the team can test them. Every description is under 125 characters.

**Link for every ad:** ${WAITLIST} with \`utm_source=<platform>&utm_medium=paid_social&utm_campaign=lotus-waitlist&utm_content=<ad id>\`, for example \`utm_content=c1\`.

## Set C: existing customers on one-way GitHub sync

**Who:** Document360 customers on the GitHub extension, where changes flow one way from GitHub into Document360 (70+ accounts). **Targeting:** LinkedIn Matched Audiences and Facebook Custom Audiences built from the customer list, plus retargeting of portal visitors. **Angle:** the sync they already use now goes both ways. Lotus is a new project type, so the ads invite them to start a Lotus project and never promise to convert the projects they have.

${adTable('c', 'C')}

${adImgs('c', 'C', 'customers')}

## Set W: technical writers and product managers

**Who:** technical writers, documentation managers, content designers and product managers at software companies whose developers keep docs in GitHub. **Targeting:** LinkedIn job titles (Technical Writer, Documentation Manager, Content Designer, Product Manager), skills (Markdown, API documentation, docs as code) and company size 50 to 1,000; X interests in technical writing and developer docs. **Angle:** docs as code without having to learn Git.

${adTable('w', 'W')}

${adImgs('w', 'W', 'writers-pms')}

## How to run them

- Keep the two sets in separate campaigns so customer and new-ICP results don't mix.
- Start Set C with C1, C2 and C6, and Set W with W1, W2 and W3. Add the rest in week two.
- **LinkedIn:** both sets. **Facebook:** Set C retargeting, plus W1, W3 and W6. **X:** C4, C5, W1 and W2, the builder-first lines.
- After a week, move budget to the lowest cost per waitlist signup in each set.
`;

setMd('nl-customers', NL_CUST);
setMd('nl-leads', NL_LEADS);
setMd('paid', PAID);

// Waitlist links inside the landing section
{
  const m = getMd('landing'); let t = m.text; const before = t;
  t = t.replace(/\]\(\/landing\)/g, `](${WAITLIST})`).replace(/href="\/landing"/g, `href="${WAITLIST}"`);
  t = t.replace(/The animated version is also at `\/landing` in the GitHub repo\./, `The live waitlist page is at ${WAITLIST}.`);
  setMd('landing', t);
  console.log('landing md links changed:', before !== t);
}

// ---------------------------------------------------------------- lockup in asset mockups (widgets, portal, community and anything else)
let lk = 0;
for (const id of [...h.matchAll(/<script type="text\/plain" id="md-([a-z0-9-]+)">/g)].map(m => m[1])) {
  const m = getMd(id); let t = m.text;
  const label = s => s.replace(/Coming soon: Document360 Lotus/, 'Coming soon').replace(/Document360 Lotus\s*(·\s*)?/, '').replace(/^\s*·\s*/, '').trim();
  const make = (cls, key, txt) => { lk++; const l = label(txt); return `<div class="${cls} has-lk"><img class="lk" src="img:${key}" alt="Document360 Lotus">${l ? `<span class="lk-sep"></span><span>${l}</span>` : ''}</div>`; };
  // eyebrow with mascot + text
  t = t.replace(/<div class="((?:wdg|pmk)-eb[^"]*)"><img src="img:mascot" alt="" width="\d+" height="\d+">([^<]+)<\/div>/g, (all, cls, txt, off) => {
    const ctx = t.slice(Math.max(0, off - 120), off);
    const onDark = /wdg-ink[^>]*>\s*$/.test(ctx) || /wdg-grad/.test(ctx.slice(ctx.lastIndexOf('<div class="wdg')));
    return make(cls, cls.includes('dark') ? 'lockup' : onDark ? 'lockup_dark' : 'lockup', txt);
  });
  // eyebrow with text only that names Document360 Lotus
  t = t.replace(/<div class="(pmk-eb[^"]*)">([^<]*Document360 Lotus[^<]*)<\/div>/g, (all, cls, txt) => make(cls, 'lockup', txt));
  if (t !== m.text) setMd(id, t);
}
console.log('lockups placed:', lk);

// lockup CSS
replaceOnce('</style>', `.has-lk{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.has-lk img.lk{width:auto!important;height:22px!important;border-radius:0!important;box-shadow:none!important;background:none!important}
.has-lk .lk-sep{width:1px;height:14px;background:currentColor;opacity:.3}
</style>`, 'style end');

// ---------------------------------------------------------------- ASSETS + cards + schedule
const aStart = h.indexOf('ASSETS = [') + 9;
let depth = 0, aEnd = 0;
for (let k = aStart; k < h.length; k++) { if (h[k] === '[') depth++; else if (h[k] === ']') { depth--; if (!depth) { aEnd = k + 1; break; } } }
const ASSETS = JSON.parse(h.slice(aStart, aEnd));
const A = id => { const a = ASSETS.find(x => x.id === id); must(a, 'asset ' + id); return a; };
Object.assign(A('landing'), { link: WAITLIST, linkLabel: 'Open the waitlist page' });
Object.assign(A('nl-customers'), {
  summary: '“Your docs in GitHub. Your team in Document360. Finally in sync.” Story, side-by-side comparison, product shot and early access band.',
  link: '/newsletters/lotus-newsletter-existing-customers', linkLabel: 'Open the email (HTML)',
});
Object.assign(A('nl-leads'), {
  title: 'Newsletter: Free Trial and Demo Request Leads', audience: 'Earlier free trial and demo request leads',
  summary: '“You looked at Document360. Here’s what’s new: docs as code.” Win-back email for leads who didn’t buy.',
  link: '/newsletters/lotus-newsletter-trial-demo-leads', linkLabel: 'Open the email (HTML)',
});
Object.assign(A('paid'), {
  title: 'Paid social: two ad sets (12 ads)', audience: 'GitHub extension customers; technical writers and PMs',
  summary: 'Six premium banners for customers on one-way GitHub sync and six for technical writers and PMs, with copy, targeting and tests.',
});
const jsonOut = JSON.stringify(ASSETS).replace(/":/g, '": ').replace(/,"/g, ', "').replace(/[‘-”]/g, c => '\\u' + c.charCodeAt(0).toString(16));
h = h.slice(0, aStart) + jsonOut + h.slice(aEnd);

function patchCard(id, oldTitle, a, thumb) {
  const s = h.indexOf(`<article class="card" data-id="${id}"`); must(s > -1, 'card ' + id);
  const e = h.indexOf('</article>', s) + 10;
  let c = h.slice(s, e);
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  c = c.split(oldTitle).join(esc(a.title));
  c = c.replace(/<p class="sum">[\s\S]*?<\/p>/, `<p class="sum">${esc(a.summary)}</p>`);
  c = c.replace(/(<dt>Audience<\/dt><dd>)[^<]*/, `$1${esc(a.audience)}`);
  c = c.replace(/data-search="[^"]*"/, `data-search="${esc([a.title, a.summary, a.channel, a.audience, a.catLabel].join(' ').toLowerCase())}"`);
  if (thumb) c = c.replace(/data-img="[^"]+"/, `data-img="${thumb}"`);
  h = h.slice(0, s) + c + h.slice(e);
}
patchCard('nl-customers', 'Newsletter: existing customers', A('nl-customers'));
patchCard('nl-leads', 'Newsletter: trial and demo leads', A('nl-leads'));
patchCard('paid', 'Paid social: 20 ads', A('paid'), 'adc1');
patchCard('shoutouts', '\u0000', A('shoutouts'), 'adw1');
patchCard('ph-banners', '\u0000', A('ph-banners'), 'adc3');
patchCard('linkedin-groups', '\u0000', A('linkedin-groups'), 'adw2');
// schedule rows
replaceOnce('data-open="nl-leads">Newsletter: trial and demo leads</button>', 'data-open="nl-leads">Newsletter: Free Trial and Demo Request Leads</button>', 'schedule nl-leads');
replaceOnce('data-open="paid">Paid social: 20 ads</button>', 'data-open="paid">Paid social: two ad sets (12 ads)</button>', 'schedule paid');

// ---------------------------------------------------------------- images
const iStart = h.indexOf('var IMGS = {') + 11;
depth = 0; let iEnd = 0;
for (let k = iStart; k < h.length; k++) { if (h[k] === '{') depth++; else if (h[k] === '}') { depth--; if (!depth) { iEnd = k + 1; break; } } }
const IMGS = JSON.parse(h.slice(iStart, iEnd));
for (let i = 1; i <= 20; i++) delete IMGS['ad' + String(i).padStart(2, '0')];
const uri = (p, type) => `data:${type};base64,` + fs.readFileSync(p).toString('base64');
for (const k of ['nlcust', 'nlcust_thumb', 'nlleads', 'nlleads_thumb']) IMGS[k] = uri(path.join(IMG, k + '.jpg'), 'image/jpeg');
for (const k of ['c', 'w']) for (let i = 1; i <= 6; i++) IMGS[`ad${k}${i}`] = uri(path.join(IMG, `ad${k}${i}.jpg`), 'image/jpeg');
IMGS.lockup = uri(path.join(BRAND, 'document360-lotus-lockup.png'), 'image/png');
IMGS.lockup_dark = uri(path.join(BRAND, 'document360-lotus-lockup-on-dark.png'), 'image/png');
h = h.slice(0, iStart) + JSON.stringify(IMGS).replace(/":"/g, '": "').replace(/","/g, '", "') + h.slice(iEnd);

// every referenced image key must exist
const refs = new Set([...h.replace(/"data:image[^"]*"/g, '""').matchAll(/(?:data-img="|img:|data-bg=")([a-z0-9_]+)/g)].map(m => m[1]));
const missing = [...refs].filter(k => !IMGS[k]);
must(!missing.length, 'missing images: ' + missing.join(', '));

fs.writeFileSync(IDX, crlf ? h.replace(/\n/g, '\r\n') : h);

// mirror the markdown into source/content
for (const id of ['nl-customers', 'nl-leads', 'paid', 'landing', 'widgets', 'portal', 'community']) {
  const f = path.join(ROOT, 'source', 'content', id + '.md');
  if (fs.existsSync(f)) fs.writeFileSync(f, getMd(id).text);
}
console.log('index.html', Math.round(h.length / 1024), 'KB');
