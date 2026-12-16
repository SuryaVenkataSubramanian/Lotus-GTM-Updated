// v8: paid social rebuilt as 20 clean banners (10 existing customers, 10 new leads), one headline and
// one description each. Updates the paid notes, the images, and the launch posts that use the banners.
// Run from the repo root after `python -I source/build/build_v4.py ads`:  node source/build/patch_v8.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const IDX = path.join(ROOT, 'index.html');
const IMG = path.join(ROOT, 'source', 'images');
const WAITLIST = 'https://document360v2.wpengine.com/docs-as-code/';
const OLD_TITLE = 'Paid social: two ad sets (12 ads)';
const NEW_TITLE = 'Paid social: two ad sets (20 banners)';

function must(c, m) { if (!c) { console.error('FAILED: ' + m); process.exit(1); } }

// Banner copy comes from build_v4.py so the notes always match the images.
const ads = JSON.parse(execFileSync('python', ['-I', '-c',
  'import sys,json; sys.path.insert(0, sys.argv[1]); import build_v4 as b; print(json.dumps({"c": b.ADS_C, "l": b.ADS_L}))',
  path.join(ROOT, 'source', 'build')], { encoding: 'utf8' }));
const plainH = h => h.replace(/~/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();
const VIS = { 'gitsync_c.jpg': 'GitHub connected', 'synced_c.jpg': 'Synced article in the editor', 'syncing_c.jpg': 'First sync in progress',
  'conflicts_c.jpg': 'Review conflicts', 'connect_c.jpg': 'Connect with GitHub', 'agent_c.jpg': 'd360.json prompt for your coding agent',
  'step1_c.jpg': 'Choose Lotus', 'audit_c.jpg': 'Audit log' };
const vis = a => a.shot ? `${a.style} · ${VIS[a.shot] || a.shot}` : `${a.style} · Lotus mascot with GitHub ⇄ Document360`;
const setTable = (list, P) => `| # | Headline (H1) | Description | Layout and visual |
| --- | --- | --- | --- |
${list.map(a => `| ${P}${a.id.slice(1)} | ${plainH(a.h)} | ${a.sub} | ${vis(a)} |`).join('\n')}`;
const gallery = (list, P) => list.map(a => `**${P}${a.id.slice(1)}: ${plainH(a.h)}**

![${P}${a.id.slice(1)}: ${plainH(a.h)} / ${a.sub}](img:ad${a.id})`).join('\n\n');

const PAID = `## Paid social: 20 banners in two sets

Every banner carries one headline and one description, and nothing else: the Document360 Lotus logo, the headline, the description and a product visual. There is no line above the headline, no audience label and no button text in the image; the platform's own **Join the waitlist** button does that job. Each headline states an outcome in plain words, built on the core message: **docs as code, with GitHub and your knowledge base synced both ways**.

All banners are **1200 × 628 px** (LinkedIn, Facebook and X link ads), alternating dark, light and gradient layouts so the team can test them.

**Link for every ad:** ${WAITLIST} with \`utm_source=<platform>&utm_medium=paid_social&utm_campaign=lotus-waitlist&utm_content=<ad id>\`, for example \`utm_content=c1\`. **Platform button:** Join the waitlist (LinkedIn "Join", Facebook "Sign up").

## Set C: existing customers (10 banners)

**Who:** Document360 customers, especially teams on the one-way GitHub extension. **Targeting:** LinkedIn Matched Audiences and Facebook Custom Audiences built from the customer list, plus retargeting of portal visitors. **Angle:** the docs they already publish in Document360 can now live in GitHub, synced both ways. Lotus is a new project type, so no banner promises to convert existing projects.

${setTable(ads.c, 'C')}

${gallery(ads.c, 'C')}

PNG files: \`assets/ads/customers/lotus-ad-c1.png\` to \`lotus-ad-c10.png\`.

## Set L: new leads (10 banners)

**Who:** free trial and demo request leads, and new prospects at software companies whose developers keep docs in GitHub. **Targeting:** LinkedIn Matched Audiences from the trial and demo lists; LinkedIn job titles (Technical Writer, Documentation Manager, Product Manager, Engineering Manager), skills (Markdown, API documentation, docs as code), company size 50 to 1,000; X interests in developer documentation. **Angle:** docs as code without giving up a real knowledge base.

${setTable(ads.l, 'L')}

${gallery(ads.l, 'L')}

PNG files: \`assets/ads/leads/lotus-ad-l1.png\` to \`lotus-ad-l10.png\`.

## How to run them

- Start each set with four banners: C1, C3, C6 and C9; L1, L2, L3 and L8. Add the rest in week two.
- **LinkedIn:** both sets. **Facebook:** Set C retargeting, plus L1, L2 and L10. **X:** C1, C8, L2 and L9.
- After a week, move budget to the lowest cost per waitlist signup in each set.
- Use the headline as the ad headline field too, and keep the intro text to one sentence: the description.
`;

let h = fs.readFileSync(IDX, 'utf8');
const crlf = h.includes('\r\n');
if (crlf) h = h.replace(/\r\n/g, '\n');

function getMd(id) {
  const open = `<script type="text/plain" id="md-${id}">`;
  const s = h.indexOf(open); must(s > -1, 'md ' + id);
  return [s + open.length, h.indexOf('</script>', s)];
}
function setMd(id, text) { const [a, b] = getMd(id); h = h.slice(0, a) + text + h.slice(b); }
setMd('paid', PAID);

// Launch posts: point each post at the new banner that matches its theme.
const POST_VIS = [
  ['adw1', 'W1 · Docs as code, without Git overhead', 'adl1'],
  ['adc3', 'C3 · End one-way documentation drift', 'adc9'],
  ['adc1', 'C1 · Your GitHub sync, now in both directions', 'adc1'],
  ['adc5', 'C5 · Set up in minutes, not sprints', 'adl9'],
  ['adw2', 'W2 · Contribute without a GitHub account', 'adl3'],
  ['adc2', 'C2 · Concurrent edits, resolved with clarity', 'adl8'],
  ['adc6', 'C6 · Early access for Document360 customers', 'adc2'],
  ['adw6', 'W6 · One source of truth for every release', 'adl10'],
];
const byKey = Object.fromEntries([...ads.c, ...ads.l].map(a => ['ad' + a.id, a]));
let shout;
{
  const [a, b] = getMd('shoutouts');
  shout = h.slice(a, b);
  for (const [oldKey, oldLabel, newKey] of POST_VIS) {
    const n = byKey[newKey]; must(n, 'banner ' + newKey);
    const label = `${newKey.slice(2).toUpperCase()} · ${plainH(n.h)}`;
    must(shout.includes(oldLabel), 'shoutouts label ' + oldLabel);
    shout = shout.split(`](img:${oldKey})`).join(`](img:${newKey}__NEW)`).split(oldLabel).join(label);
  }
  shout = shout.replace(/__NEW\)/g, ')')
    .replace('The visuals are in `assets/ads/customers` (C) and `assets/ads/writers-pms` (W).', 'The visuals are in `assets/ads/customers` (C) and `assets/ads/leads` (L).');
  must(!/img:adw/.test(shout), 'old W images left in posts');
  setMd('shoutouts', shout);
}

// Asset, card and schedule row
{
  const aStart = h.indexOf('ASSETS = [') + 9;
  let d = 0, aEnd = 0;
  for (let k = aStart; k < h.length; k++) { if (h[k] === '[') d++; else if (h[k] === ']') { d--; if (!d) { aEnd = k + 1; break; } } }
  const ASSETS = JSON.parse(h.slice(aStart, aEnd));
  const p = ASSETS.find(a => a.id === 'paid'); must(p, 'paid asset');
  p.title = NEW_TITLE;
  p.audience = 'Existing customers; new leads';
  p.summary = 'Ten clean banners for existing customers and ten for new leads. Each has one headline and one description that state an outcome of docs as code, synced both ways.';
  h = h.slice(0, aStart) + JSON.stringify(ASSETS).replace(/":/g, '": ').replace(/,"/g, ', "') + h.slice(aEnd);
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const s = h.indexOf('<article class="card" data-id="paid"'); must(s > -1, 'paid card');
  const e = h.indexOf('</article>', s) + 10;
  let c = h.slice(s, e).split(OLD_TITLE).join(NEW_TITLE)
    .replace(/<p class="sum">[\s\S]*?<\/p>/, `<p class="sum">${esc(p.summary)}</p>`)
    .replace(/<dt>Audience<\/dt><dd>[^<]*<\/dd>/, `<dt>Audience</dt><dd>${esc(p.audience)}</dd>`)
    .replace(/data-search="[^"]*"/, `data-search="${esc([p.title, p.summary, p.channel, p.audience, p.catLabel].join(' ').toLowerCase())}"`);
  h = h.slice(0, s) + c + h.slice(e);
  h = h.split(OLD_TITLE).join(NEW_TITLE);
  // Card thumbnails that used the old W banners
  h = h.replace('data-img="adw1"', 'data-img="adl1"').replace('data-img="adw2"', 'data-img="adl3"');
}

// Images
{
  const iStart = h.indexOf('var IMGS = {') + 11;
  let depth = 0, iEnd = 0;
  for (let k = iStart; k < h.length; k++) { if (h[k] === '{') depth++; else if (h[k] === '}') { depth--; if (!depth) { iEnd = k + 1; break; } } }
  const IMGS = JSON.parse(h.slice(iStart, iEnd));
  const uri = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
  for (const k of Object.keys(IMGS)) if (/^ad[cw]\d+$/.test(k)) delete IMGS[k];
  for (const a of [...ads.c, ...ads.l]) IMGS['ad' + a.id] = uri(path.join(IMG, 'ad' + a.id + '.jpg'));
  h = h.slice(0, iStart) + JSON.stringify(IMGS).replace(/":"/g, '": "').replace(/","/g, '", "') + h.slice(iEnd);
  for (const m of h.match(/(img:|data-img=")ad[a-z]\d+/g) || []) must(IMGS[m.replace(/^(img:|data-img=")/, '')], 'missing image ' + m);
}

must(!h.includes(OLD_TITLE), 'old title left');
must(!h.includes('writers-pms'), 'writers-pms left');
fs.writeFileSync(IDX, crlf ? h.replace(/\n/g, '\r\n') : h);

const cdir = path.join(ROOT, 'source', 'content');
fs.writeFileSync(path.join(cdir, 'paid.md'), PAID);
fs.writeFileSync(path.join(cdir, 'shoutouts.md'), shout);
const rp = path.join(ROOT, 'README.md');
fs.writeFileSync(rp, fs.readFileSync(rp, 'utf8').replace('`ads/customers/` and `ads/writers-pms/` (two premium paid social sets, six 1200 × 628 banners each)',
  '`ads/customers/` and `ads/leads/` (two paid social sets, ten 1200 × 628 banners each)'));
console.log('done');
