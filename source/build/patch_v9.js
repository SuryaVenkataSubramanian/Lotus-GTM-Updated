// v9: Product Hunt support outreach. Two LinkedIn messages (existing influencers; makers from the
// Product Hunt leaderboard) and a list of 50 makers.
// The maker list names real people, so it is kept out of this public repository: it lives in
// source/private/ph-makers.json (git-ignored) and scripts/build-artifact.js adds it to the private
// command center artifact between the makers:start and makers:end markers.
// Run from the repo root:  node source/build/patch_v9.js
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const IDX = path.join(ROOT, 'index.html');
const ID = 'ph-support';
const TITLE = 'Product Hunt: support messages and 50 makers';

function must(c, m) { if (!c) { console.error('FAILED: ' + m); process.exit(1); } }
const quote = t => t.split('\n').map(l => (l ? '> ' + l : '>')).join('\n');

const INFLUENCER = `Hi {first name},

Hope you're doing well! In mid-January we're launching a major new feature of Document360 on Product Hunt: two-way GitHub sync, so docs live in GitHub and in the knowledge base at the same time.

It's a feature launch, not a new product, and your support would mean a lot. Could you upvote it on launch day to help us climb in our category? I'll send you the link that morning.

Thanks so much,
{Your name}`;

const MAKER = `Hi {first name}, I saw {product} on the Product Hunt leaderboard and figured I'd say hi. We're launching on Product Hunt in mid-January. Okay if I reach out closer to the date for your support? Happy to do the same for yours.`;

const MAKER_DAY = `Hi {first name}, we're live on Product Hunt today: {launch link}. We'd really appreciate your support, and let me know when your next launch is so I can return the favour.`;

const MD = `## Product Hunt support: two LinkedIn messages

Two short LinkedIn messages to line up support for the mid-January feature launch on Product Hunt: one for the influencers already in our program, one for makers who recently placed in Product Hunt's daily top 5.

## Message 1: existing LinkedIn influencers

**Send:** first week of January, as a LinkedIn message. **Then:** send the launch link on the morning of launch day.

${quote(INFLUENCER)}

## Message 2: Product Hunt makers (connection note)

**Send:** now, as the note on a LinkedIn connection request. It is under 300 characters (the LinkedIn limit), so it fits even with a long product name. Replace {first name} and {product} from the table below.

${quote(MAKER)}

**On launch day**, to the makers who said yes:

${quote(MAKER_DAY)}

## How to use these

- **Product Hunt's rules:** Product Hunt discourages asking people to upvote, and it can discount votes from people who arrive on a direct link and vote without engaging. If you want to stay well inside the rules, replace "upvote it" with "check it out and share your thoughts in the comments". A comment from a real user also helps the launch more than a vote alone.
- **The influencer brief** in the Influencer program card says "don't ask anyone to upvote". Message 1 is a direct request, so send it as a personal note, never in a group post, and keep the brief for their own posts.
- Send maker notes in batches of 10 to 15 a day: LinkedIn limits connection requests per week.
- Return the favour: note each maker's next launch date and support it.

## 50 makers from the Product Hunt leaderboard

<!-- makers:start -->
_The list of 50 makers names real people, so it is kept out of the public GitHub repository. It appears in the command center artifact._
<!-- makers:end -->
`;

// ---------------------------------------------------------------- write into the command center
let h = fs.readFileSync(IDX, 'utf8');
const crlf = h.includes('\r\n');
if (crlf) h = h.replace(/\r\n/g, '\n');
const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const asset = {
  id: ID, title: TITLE, cat: 'ph', catLabel: 'Product Hunt', phase: 'warm', phaseLabel: 'Warm the crowd',
  channel: 'LinkedIn messages', audience: 'Existing influencers; Product Hunt makers',
  summary: 'A short LinkedIn message asking our influencers to support the mid-January feature launch, and a connection note for 50 makers who recently placed in Product Hunt’s daily top 5.',
  link: null, linkLabel: null, img: null, date: '2026-12-18', dateLabel: '18 Dec 2026',
};

const aStart = h.indexOf('ASSETS = [') + 9;
let d = 0, aEnd = 0;
for (let k = aStart; k < h.length; k++) { if (h[k] === '[') d++; else if (h[k] === ']') { d--; if (!d) { aEnd = k + 1; break; } } }
let ASSETS = JSON.parse(h.slice(aStart, aEnd)).filter(a => a.id !== ID);
const at = ASSETS.findIndex(a => a.id === 'ph-prelaunch'); must(at > -1, 'ph-prelaunch asset');
ASSETS.splice(at + 1, 0, asset);
h = h.slice(0, aStart) + JSON.stringify(ASSETS).replace(/":/g, '": ').replace(/,"/g, ', "') + h.slice(aEnd);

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
removeBlock(`<article class="card" data-id="${ID}"`, '</article>\n');
removeBlock(`<li class="sc-row" data-id="${ID}"`, '</li>');
{
  const s = h.indexOf('<article class="card" data-id="ph-prelaunch"'); must(s > -1, 'card ph-prelaunch');
  const e = h.indexOf('</article>', s) + 10;
  const c = h.slice(s, e).split('ph-prelaunch').join(ID)
    .replace(/data-status="[^"]*"/, 'data-status="not_started"')
    .replace(/data-search="[^"]*"/, `data-search="${esc([TITLE, asset.summary, asset.channel, asset.audience, asset.catLabel].join(' ').toLowerCase())}"`)
    .replace(/<h3>[\s\S]*?<\/h3>/, `<h3>${esc(TITLE)}</h3>`)
    .replace(/<p class="sum">[\s\S]*?<\/p>/, `<p class="sum">${esc(asset.summary)}</p>`)
    .replace(/<dl class="facts">[\s\S]*?<\/dl>/, `<dl class="facts"><div><dt>Channel</dt><dd>${esc(asset.channel)}</dd></div><div><dt>Audience</dt><dd>${esc(asset.audience)}</dd></div></dl>`)
    .replace(/aria-label="View full resource: [^"]*"/g, `aria-label="View full resource: ${esc(TITLE)}"`)
    .replace(/aria-label="Notes for [^"]*"/g, `aria-label="Notes for ${esc(TITLE)}"`)
    .replace(/<a class="ext"[\s\S]*?<\/a>/, '')
    .replace(/(<span class="date-tag[^"]*">[\s\S]*?<\/svg>)[^<]*/, (_, a) => a + asset.dateLabel);
  h = h.slice(0, e) + '\n' + c + h.slice(e);
}
{
  const later = ASSETS.filter(a => a.date && a.date > asset.date && h.includes(`<li class="sc-row" data-id="${a.id}"`))
    .sort((a, b) => a.date.localeCompare(b.date));
  must(later.length, 'later schedule row');
  const row = `<li class="sc-row" data-id="${ID}"><span class="sc-date">${asset.dateLabel}</span><button class="sc-title" type="button" data-open="${ID}">${esc(TITLE)}</button><span class="sc-st" data-sc="${ID}">Not started</span></li>`;
  const p = h.indexOf(`<li class="sc-row" data-id="${later[0].id}"`);
  h = h.slice(0, p) + row + h.slice(p);
}
fs.writeFileSync(IDX, crlf ? h.replace(/\n/g, '\r\n') : h);
fs.writeFileSync(path.join(ROOT, 'source', 'content', `${ID}.md`), MD);
console.log('done; maker note length', MAKER.length, 'chars before names');
