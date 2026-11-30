// v5: one core message across every asset: "Docs as code. GitHub and Document360, synced both ways."
// Updates the command center copy, the newsletter and ad notes, and refreshes the rendered images.
// Run from the repo root after build_v4.py:  node source/build/patch_v5.js
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const IDX = path.join(ROOT, 'index.html');
const IMG = path.join(ROOT, 'source', 'images');
const CORE = 'Docs as code. GitHub and Document360, synced both ways';

function must(c, m) { if (!c) { console.error('FAILED: ' + m); process.exit(1); } }

// Copy rules, applied to every markdown block and to source/content/*.md
function rewrite(t) {
  return t
    .replace(/Docs as code, synced both ways with GitHub/g, CORE)
    .replace(/Tagline \(42 of 60 characters\)/g, `Tagline (${CORE.length} of 60 characters)`)
    .replace(/Docs as code[,.] [Ss]ynced both ways/g, CORE)
    .replace(/docs as code, synced both ways between GitHub and Document360/g, 'docs as code, with GitHub and Document360 synced both ways')
    .replace(/docs as code, synced both ways/g, 'docs as code, with GitHub and Document360 synced both ways')
    // newsletter notes written by patch_v4
    .replace(/"Docs as code\. Synced both ways\."/g, `"${CORE}."`)
    .replace(/\*\*Hero banner:\*\* "Keep docs in GitHub\. Edit them anywhere\."/, `**Hero banner:** "${CORE}." with the Lotus mascot`)
    .replace(/\*\*Early access band:\*\* "Knowledge base and GitHub, finally in sync\."/, '**Early access band:** "GitHub and Document360, synced both ways."')
    .replace(/\*\*Early access band:\*\* "Your docs in GitHub\. Your team in Document360\."/, `**Early access band:** "${CORE}."`)
    .replace(/(\| Alt subject \| )Early access for customers: Document360 Lotus \(Beta\)( \|)/, `$1${CORE}$2`)
    .replace(/(\| Alt subject \| )Keep your docs in GitHub\. Give your whole team a real editor\.( \|)/, `$1${CORE}$2`)
    // ad set notes
    .replace(/carries the Document360 Lotus logo, an audience tag, the headline/, `carries the Document360 Lotus logo, an audience tag, the core line "${CORE}.", the headline`);
}

let h = fs.readFileSync(IDX, 'utf8');
const crlf = h.includes('\r\n');
if (crlf) h = h.replace(/\r\n/g, '\n');

// ---------------------------------------------------------------- email and ad notes, rewritten in full
const WAITLIST = 'https://document360v2.wpengine.com/docs-as-code/';
const NL_CUST = `| Field | Copy |
| --- | --- |
| Audience | Existing customers |
| Subject line | Docs as code: GitHub and Document360, synced both ways |
| Alt subject | Early access for customers: Document360 Lotus (Beta) |
| Preheader | End the manual work of keeping two copies of your documentation aligned. Early access opens to customers first. |
| CTA | Join the waitlist → ${WAITLIST} (\`utm_content=customers_hero\` / \`customers_footer\`) |
| Under the button | Early access is limited and offered to existing customers first. |

## Core message

**${CORE}.** Every section moves from the pain point (two copies of the same documentation that drift apart) to the outcome (one source of truth, synced both ways).

## How the email flows

It follows the structure of the Eddy AI Search email for legacy customers, in the look of the Lotus waitlist page: dark hero, Lotus purple to pink gradient, lavender background.

1. **Header:** the Document360 Lotus logo and the core message.
2. **Hero banner:** "Docs as code. GitHub and Document360, synced both ways." with the Lotus mascot and the GitHub ⇄ Document360 sync pill.
3. **The pain point:** "Most documentation teams maintain two versions of the truth." Developers update GitHub, writers update Document360, and the copies drift apart with every release.
4. **The outcome:** "Document360 Lotus removes the second copy. Developers commit in GitHub, writers edit in Document360, and every change is synced both ways."
5. **The difference, side by side:** "Two disconnected copies, versus one source of truth", five rows from source of truth to GitHub access.
6. **Product shot:** the Review conflicts screen.
7. **Three things worth knowing:** connect any repository and branch; setup handled by your coding agent; conflicts resolved with full context.
8. **Early access band:** "GitHub and Document360, synced both ways." It confirms existing projects remain unchanged, then the Join the waitlist button.
9. **Footer:** email preference and unsubscribe links.

**Before sending:** open the HTML with the button above and import it into Ortto. Its images load from this site (\`/newsletters/img/\` and \`/assets/brand/\`). To serve them from Ortto instead, upload \`hero-customers.png\`, \`product-customers.png\`, \`document360-lotus-lockup.png\` and \`lotus-mascot-512.png\`, then swap each image \`src\`. The greeting and footer merge tags are already in place. The full email preview is below.
`;
const NL_LEADS = `| Field | Copy |
| --- | --- |
| Audience | Free trial and demo request leads from earlier months who didn't buy |
| Subject line | Docs as code: GitHub and Document360, synced both ways |
| Alt subject | Keep your docs in GitHub, with a knowledge base your whole team can edit |
| Preheader | Developers keep working in GitHub. Writers and product managers work in Document360. Every change stays aligned. |
| CTA | Join the waitlist → ${WAITLIST} (\`utm_content=leads_hero\` / \`leads_footer\`) |
| Under the button | Early access is limited. |

## Core message

**${CORE}.** The email names the trade-off these leads faced and shows the outcome: no more choosing between GitHub and a knowledge base.

## Why this audience

These teams tried Document360 or requested a demo, then kept their docs in a repository or chose another tool. For engineering-led teams, the usual blocker was having to choose between GitHub and a knowledge base. This email reopens the conversation with the one thing that changed: that choice is gone.

## How the email flows

The same structure as the customer email, in the Lotus waitlist page look.

1. **Header:** the Document360 Lotus logo and the core message.
2. **Hero banner:** "Docs as code. GitHub and Document360, synced both ways." with the mascot and sync pill.
3. **The pain point:** "For many teams evaluating a knowledge base, documentation stored in GitHub is the deciding factor." Moving it disrupts developers; keeping it there makes writers and PMs depend on Git.
4. **The outcome:** "Document360 Lotus removes that trade-off. Your documentation stays in GitHub, your whole team edits in Document360, and every change is synced both ways."
5. **The difference, side by side:** "Repository-only docs, versus docs synced with Document360", five rows from who can contribute to reader experience.
6. **Product shot:** a synced article in the Lotus editor.
7. **Three things worth knowing:** fast, guided setup; no Git required for writers; pull requests built in.
8. **Early access band:** "GitHub and Document360, synced both ways." and the Join the waitlist button.
9. **Footer:** email preference and unsubscribe links.

**Before sending:** open the HTML with the button above and import it into Ortto. Its images load from this site; to serve them from Ortto instead, upload \`hero-leads.png\`, \`product-leads.png\`, \`document360-lotus-lockup.png\` and \`lotus-mascot-512.png\` and swap each image \`src\`. Suppress anyone who has become a customer since their trial or demo. The full email preview is below.
`;
const ADS = {
  c: [
    ['Using one-way GitHub sync today? Document360 Lotus commits edits made in Document360 back to GitHub.', 'Your GitHub sync, now in both directions', 'Edits made in Document360 are committed back to your repository.', 'Updates made in Document360 never reach the repository'],
    ['When an article changes in GitHub and Document360, Lotus shows both versions so you choose.', 'Concurrent edits, resolved with clarity', 'Review both versions side by side and keep the right one, or both.', 'The latest edit silently overwrites the other'],
    ['One-way sync leaves your repository behind. Document360 Lotus keeps GitHub and Document360 aligned.', 'End one-way documentation drift', 'Updates made in Document360 no longer stop short of your repository.', 'The repository and the knowledge base drift apart'],
    ['Branch, open a pull request, then merge and publish, all without leaving Document360.', 'Review, merge and publish', 'Branches and pull requests, managed directly in Document360.', 'Reviews and publishing spread across separate tools'],
    ['No d360.json yet? Your coding agent generates it from a single prompt. Setup takes minutes.', 'Set up in minutes, not sprints', 'Your coding agent generates the d360.json configuration from one prompt.', 'Configuration work delays adoption'],
    ['Join the waitlist for early access to Document360 Lotus. Existing customers are invited first.', 'Early access for Document360 customers', 'Start a Document360 Lotus project. Existing projects remain unchanged.', 'Concern about disrupting current projects'],
  ],
  w: [
    ['Docs as code without Git skills. Developers stay in GitHub; your team works in Document360.', 'Docs as code, without Git overhead', 'Developers work in GitHub. Writers and PMs work in Document360.', 'Docs as code usually requires Git skills'],
    ['Writers and PMs contribute without a GitHub account. Lotus commits every published change to GitHub.', 'Contribute without a GitHub account', 'Edit in Document360. Lotus commits every published change to GitHub.', 'Writers depend on developers to update docs'],
    ['No more copying developer changes by hand. Every GitHub commit appears in Document360 automatically.', 'Developer updates, synced automatically', 'Every commit in GitHub appears in Document360. No manual copying.', 'Developer changes are copied across by hand'],
    ['Review every changed article before publishing, with Auto Fix for SEO descriptions and tags.', 'Publish with complete confidence', 'Review every changed article, with Auto Fix for SEO descriptions, tags and related articles.', 'Publishing without a clear view of what changed'],
    ['Every commit, pull request and merge in one audit log, so you always know who changed what.', 'A complete record of every change', 'Commits, pull requests and merges, tracked in one audit log.', 'No reliable record of who changed what'],
    ['Keep developers, writers and PMs aligned on the same docs for every release, synced both ways.', 'One source of truth for every release', 'Developers, writers and product managers aligned on the same documentation.', 'Release documentation that never quite matches the product'],
  ],
};
for (const k of ['c', 'w']) for (const [d] of ADS[k]) must(d.length < 125, 'description too long: ' + d);
const adTable = (k, P) => '| # | Pain point | Description | Banner headline (outcome) | Banner subline |\n| --- | --- | --- | --- | --- |\n' +
  ADS[k].map((r, i) => `| ${P}${i + 1} | ${r[3]} | ${r[0]} | ${r[1]} | ${r[2]} |`).join('\n');
const adImgs = (k, P, folder) => ADS[k].map((r, i) => `**${P}${i + 1}: ${r[1]}**\n\n![${P}${i + 1}: ${r[1]} / ${r[2]}](img:ad${k}${i + 1})`).join('\n\n') +
  `\n\nPNG files: \`assets/ads/${folder}/lotus-ad-${k}1.png\` to \`lotus-ad-${k}6.png\`.`;
const PAID = `## Two premium ad sets, 12 banners

**Core message on every banner:** "${CORE}." Each ad pairs one pain point with its outcome: the pain point drives the description, and the headline states the outcome.

One set is for existing customers on the one-way GitHub extension, the other for the new ICP: technical writers and product managers. Every banner is **1200 × 628 px** (LinkedIn, Facebook and X link ads) in the Lotus waitlist page look, and carries the Document360 Lotus logo, an audience tag, the core message, the headline, the subline and a "Join the waitlist" button. Dark, light and gradient layouts alternate so the team can test them. Every description is under 125 characters.

**Link for every ad:** ${WAITLIST} with \`utm_source=<platform>&utm_medium=paid_social&utm_campaign=lotus-waitlist&utm_content=<ad id>\`, for example \`utm_content=c1\`.

## Set C: existing customers on one-way GitHub sync

**Who:** Document360 customers on the GitHub extension, where changes flow one way from GitHub into Document360 (70+ accounts). **Targeting:** LinkedIn Matched Audiences and Facebook Custom Audiences built from the customer list, plus retargeting of portal visitors. **Angle:** the sync they already rely on now runs in both directions. Lotus is a new project type, so the ads invite them to start a Lotus project and never promise to convert existing projects.

${adTable('c', 'C')}

${adImgs('c', 'C', 'customers')}

## Set W: technical writers and product managers

**Who:** technical writers, documentation managers, content designers and product managers at software companies whose developers keep docs in GitHub. **Targeting:** LinkedIn job titles (Technical Writer, Documentation Manager, Content Designer, Product Manager), skills (Markdown, API documentation, docs as code) and company size 50 to 1,000; X interests in technical writing and developer documentation. **Angle:** the benefits of docs as code, without the Git overhead.

${adTable('w', 'W')}

${adImgs('w', 'W', 'writers-pms')}

## How to run them

- Keep the two sets in separate campaigns so customer and new-ICP results don't mix.
- Start Set C with C1, C3 and C6, and Set W with W1, W2 and W3. Add the rest in week two.
- **LinkedIn:** both sets. **Facebook:** Set C retargeting, plus W1, W3 and W6. **X:** C4, C5, W1 and W3.
- After a week, move budget to the lowest cost per waitlist signup in each set.
`;
function setMd(id, text) {
  const open = `<script type="text/plain" id="md-${id}">`;
  const s = h.indexOf(open); must(s > -1, 'md ' + id);
  const e = h.indexOf('</script>', s);
  h = h.slice(0, s + open.length) + text + h.slice(e);
}
setMd('nl-customers', NL_CUST);
setMd('nl-leads', NL_LEADS);
setMd('paid', PAID);

// Card summaries
const SUMS = {
  'nl-customers': '“Docs as code: GitHub and Document360, synced both ways.” From two drifting copies to one source of truth, with early access for customers.',
  'nl-leads': '“Docs as code: GitHub and Document360, synced both ways.” Win-back email that removes the GitHub-or-knowledge-base trade-off.',
  'paid': 'Six premium banners for customers on one-way GitHub sync and six for technical writers and PMs, each pairing a pain point with its outcome.',
};
{
  const aStart = h.indexOf('ASSETS = [') + 9;
  let d = 0, aEnd = 0;
  for (let k = aStart; k < h.length; k++) { if (h[k] === '[') d++; else if (h[k] === ']') { d--; if (!d) { aEnd = k + 1; break; } } }
  const ASSETS = JSON.parse(h.slice(aStart, aEnd));
  for (const a of ASSETS) if (SUMS[a.id]) a.summary = SUMS[a.id];
  h = h.slice(0, aStart) + JSON.stringify(ASSETS).replace(/":/g, '": ').replace(/,"/g, ', "') + h.slice(aEnd);
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  for (const a of ASSETS.filter(x => SUMS[x.id])) {
    const s = h.indexOf(`<article class="card" data-id="${a.id}"`); must(s > -1, 'card ' + a.id);
    const e = h.indexOf('</article>', s) + 10;
    let c = h.slice(s, e);
    c = c.replace(/<p class="sum">[\s\S]*?<\/p>/, `<p class="sum">${esc(a.summary)}</p>`);
    c = c.replace(/data-search="[^"]*"/, `data-search="${esc([a.title, a.summary, a.channel, a.audience, a.catLabel].join(' ').toLowerCase())}"`);
    h = h.slice(0, s) + c + h.slice(e);
  }
}

let changed = 0;
h = h.replace(/(<script type="text\/plain" id="md-[a-z0-9-]+">)([\s\S]*?)(<\/script>)/g, (all, a, body, z) => {
  const nb = rewrite(body); if (nb !== body) changed++; return a + nb + z;
});
console.log('markdown blocks updated:', changed);

// Command center hero
const heroOld = '<h1 id="hero-title">Docs as code, <em>synced both ways.</em></h1>';
must(h.includes(heroOld), 'hero title');
h = h.replace(heroOld, '<h1 id="hero-title">Docs as code. <em>GitHub and Document360, synced both ways.</em></h1>');

// Images rendered by build_v4.py
const iStart = h.indexOf('var IMGS = {') + 11;
let depth = 0, iEnd = 0;
for (let k = iStart; k < h.length; k++) { if (h[k] === '{') depth++; else if (h[k] === '}') { depth--; if (!depth) { iEnd = k + 1; break; } } }
const IMGS = JSON.parse(h.slice(iStart, iEnd));
const uri = p => 'data:image/jpeg;base64,' + fs.readFileSync(p).toString('base64');
for (const k of ['nlcust', 'nlcust_thumb', 'nlleads', 'nlleads_thumb']) IMGS[k] = uri(path.join(IMG, k + '.jpg'));
for (const k of ['c', 'w']) for (let i = 1; i <= 6; i++) IMGS[`ad${k}${i}`] = uri(path.join(IMG, `ad${k}${i}.jpg`));
h = h.slice(0, iStart) + JSON.stringify(IMGS).replace(/":"/g, '": "').replace(/","/g, '", "') + h.slice(iEnd);

// Check: no old tagline forms left
const plain = h.replace(/"data:image[^"]*"/g, '""');
const left = plain.match(/Docs as code[,.] (<em>)?[Ss]ynced both ways|docs as code, synced both ways|Synced both ways\."/g);
must(!left, 'old tagline still present: ' + JSON.stringify(left));
fs.writeFileSync(IDX, crlf ? h.replace(/\n/g, '\r\n') : h);

// Mirror into source/content and README
const cdir = path.join(ROOT, 'source', 'content');
for (const f of fs.readdirSync(cdir).filter(f => f.endsWith('.md'))) {
  const p = path.join(cdir, f), t = fs.readFileSync(p, 'utf8'), n = rewrite(t);
  if (n !== t) { fs.writeFileSync(p, n); console.log('content', f); }
}
fs.writeFileSync(path.join(cdir, 'nl-customers.md'), NL_CUST);
fs.writeFileSync(path.join(cdir, 'nl-leads.md'), NL_LEADS);
fs.writeFileSync(path.join(cdir, 'paid.md'), PAID);
const rp = path.join(ROOT, 'README.md');
let r = fs.readFileSync(rp, 'utf8');
r = r.replace('**Docs as code, synced both ways.**', `**${CORE}.**`);
fs.writeFileSync(rp, r);
console.log('done');
