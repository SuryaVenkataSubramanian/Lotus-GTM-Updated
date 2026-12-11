// v7: PR and developer-community outreach for the January launch (20 sites, one email each).
// Contacts were researched on 2026-12-11 from each site's own pages.
// Run from the repo root:  node source/build/patch_v7.js
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const IDX = path.join(ROOT, 'index.html');
const ID = 'outreach';
const TITLE = 'PR and developer outreach (21 sites)';

function must(c, m) { if (!c) { console.error('FAILED: ' + m); process.exit(1); } }

const SIGN = `Best regards,
[Your name]
VP of Marketing, Document360`;

// ---------------------------------------------------------------- PR and media sites
const PR = [
  {
    name: 'The New Stack', url: 'https://thenewstack.io', page: 'https://thenewstack.io/sponsorship/',
    email: 'sales@thenewstack.io', ok: true,
    offers: 'Sponsored article, site display, newsletter', reach: 'Leading cloud-native and DevOps publication',
    subject: 'Launch partnership: Document360 Lotus, week of 4 January',
    body: `Hi The New Stack team,

In the first week of January we launch Document360 Lotus: docs as code, with GitHub and Document360 synced both ways. Developers keep documentation as Markdown in their repository, writers and product managers edit it in Document360, and every change syncs in both directions.

Your readers run the platforms where out-of-date documentation costs the most, so we would like The New Stack as a launch partner. We are interested in a sponsored article, newsletter placement and on-site display, live in the week of 4 January.

Could you share availability for that week, package options and rates? We can provide briefs and assets within days.`,
  },
  {
    name: 'InfoQ', url: 'https://www.infoq.com', page: 'https://get.infoq.com/infoq-mediakit/',
    email: 'sales@infoq.com (news: editors@infoq.com)', ok: true,
    offers: 'Site advertising, newsletter, editorial news', reach: '1.2M+ monthly readers; 250K+ newsletter',
    subject: 'Document360 Lotus launch: InfoQ partnership in early January',
    body: `Hello InfoQ team,

Document360 is launching Document360 Lotus in the first week of January. It brings docs as code to teams that also need a knowledge base: documentation lives in GitHub, syncs both ways with Document360, and stays accurate as engineering ships.

InfoQ's audience of architects and senior engineers is exactly who owns this decision. We would like to explore a launch-week programme: sponsored content, a newsletter placement and on-site display, with a link to a technical walkthrough.

Could you send your media kit, rates and January availability? Separately, we are happy to brief your editors on the launch.`,
  },
  {
    name: 'DZone', url: 'https://dzone.com', page: 'https://advertise.dzone.com/',
    email: 'sales@dzone.com', ok: false,
    offers: 'Sponsored content, site ads, newsletter', reach: '5M+ annual visitors; 2M+ members',
    subject: 'Sponsored launch content on DZone: Document360 Lotus',
    body: `Hi DZone team,

We are launching Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways. Developers commit Markdown, writers edit in a knowledge base, and both stay in sync automatically.

DZone's practitioner community is a natural home for this. We would like to run sponsored technical content with a backlink, a newsletter placement and on-site promotion during launch week.

Please share the available formats, pricing and January dates, and we will move quickly on assets.`,
  },
  {
    name: 'DevOps.com (Techstrong)', url: 'https://devops.com', page: 'https://devops.com/media-kit/',
    email: 'parker@devops.com (Parker Yates)', ok: true,
    offers: 'Sponsored articles, site ads, email, press releases', reach: 'DevOps practitioners and engineering leaders',
    subject: 'Document360 Lotus: launch partnership with DevOps.com',
    body: `Hi Parker,

Document360 launches Document360 Lotus in the first week of January. It treats documentation like code: Markdown in GitHub, synced both ways with Document360, so documentation moves at the same pace as releases.

Two-way sync and docs in the delivery pipeline are a DevOps story, and we would like DevOps.com to carry it. We are interested in sponsored content, an email placement and site display for the week of 4 January, plus coverage of the press release.

Could you share package options and rates for that window?`,
  },
  {
    name: 'HackerNoon', url: 'https://hackernoon.com', page: 'https://business.hackernoon.com/',
    email: 'Form only: business.hackernoon.com (Book a demo)', ok: true,
    offers: 'Business blog, backlinks, targeted ads, newsletter, press release distribution', reach: '4M+ monthly readers; 305K+ newsletter',
    subject: 'Launch package: Document360 Lotus on HackerNoon',
    body: `Hello HackerNoon team,

In the first week of January we launch Document360 Lotus: docs as code, with GitHub and Document360 synced both ways.

We would like a single launch package with HackerNoon: a dedicated business blog post with a backlink, press release distribution, a newsletter mention and a targeted placement on the site, all live in the week of 4 January.

Please share a combined quote and the deadlines for content and assets.`,
  },
  {
    name: 'SD Times', url: 'https://sdtimes.com', page: 'https://assets.sdtimes.com/sd-times-advertise',
    email: 'Form only: assets.sdtimes.com/sd-times-advertise', ok: true,
    offers: 'Sponsored content, site ads, daily newsletter, news', reach: '210K+ monthly uniques; 27K daily newsletter',
    subject: 'Document360 Lotus launch: SD Times sponsorship and briefing',
    body: `Hello SD Times team,

Document360 launches Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways, so engineering and documentation teams finally work from one source of truth.

Your readers lead development teams and choose the tools that keep documentation current. We would like sponsored content, a daily newsletter placement and site display during launch week. We would also welcome a briefing with your editors about a week before release.

Could you share options, rates and January availability?`,
  },
  {
    name: 'InfoWorld (Foundry)', url: 'https://www.infoworld.com', page: 'https://www.infoworld.com/about/contactus.html',
    email: 'Form via Foundry (contributor network: edward.murray@foundryco.com)', ok: true,
    offers: 'BrandPost sponsored content, site ads, newsletters', reach: 'Developers and architects (Foundry)',
    subject: 'BrandPost and launch placements: Document360 Lotus',
    body: `Hello InfoWorld team,

We are launching Document360 Lotus in the first week of January. It brings docs as code to the whole team: documentation stays in GitHub, writers and product managers edit it in Document360, and every change syncs both ways.

We would like to run a BrandPost alongside newsletter and on-site placements for launch week, aimed at developers and architects who own documentation workflows.

Could you share BrandPost formats, rates and January availability?`,
  },
  {
    name: 'LeadDev', url: 'https://leaddev.com', page: 'https://leaddev.com/commercial/digital',
    email: 'Form only: leaddev.com/commercial/digital', ok: true,
    offers: 'Partnered content, site ads, newsletter', reach: '1M unique visitors; 50K+ engineering leaders',
    subject: 'Partnered content for engineering leaders: Document360 Lotus',
    body: `Hello LeadDev team,

Document360 launches Document360 Lotus in the first week of January. Engineering leaders tell us documentation drifts because it lives in two places; Lotus keeps it in GitHub and syncs it both ways with Document360, so the whole team works from one source of truth.

We would like to partner on content for your engineering-leader audience, with newsletter and on-site placements in the week of 4 January.

Could you share available formats, pricing and January dates?`,
  },
  {
    name: 'DEVOPSdigest', url: 'https://devopsdigest.com', page: 'https://devopsdigest.com/pr-tips',
    email: 'pete@apmdigest.com (Pete Goldin; written as "pete (at) apmdigest (dot) com")', ok: true,
    offers: 'Press releases in Industry News (send on launch day), contributed blogs', reach: 'DevOps news and analysis',
    subject: 'News: Document360 launches Document360 Lotus, two-way GitHub sync for docs',
    body: `Hi Pete,

Today Document360 launches Document360 Lotus: docs as code, with GitHub and Document360 synced both ways. Developers commit Markdown in GitHub, writers edit in Document360, and every change syncs in both directions.

The press release is here: [press release link]. We would appreciate its inclusion in Industry News, and we would also like to contribute a vendor blog on keeping documentation in step with continuous delivery.

Separately, if DEVOPSdigest offers paid placements, we would be glad to see the commercial details.`,
    note: 'Send on launch day only: DEVOPSdigest prefers press releases on the day of announcement, not under embargo.',
  },
  {
    name: 'Developer Tech News (TechForge)', url: 'https://www.developer-tech.com', page: 'https://www.developer-tech.com/contact-us/',
    email: 'Form only: developer-tech.com/contact-us (choose "Media pack")', ok: true,
    offers: 'Sponsored articles, press releases, newsletter', reach: 'Developer news across TechForge',
    subject: 'Media pack request: Document360 Lotus launch, early January',
    body: `Hello Developer Tech team,

Document360 launches Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways.

We are planning launch-week coverage and would like to understand your options for a sponsored article with a backlink, press release publication and a newsletter feature.

Could you send the media pack, rates and January availability?`,
  },
];

// ---------------------------------------------------------------- developer community sites
const EXT = [
  {
    name: 'daily.dev', url: 'https://daily.dev', page: 'https://business.daily.dev/',
    email: 'Form only: business.daily.dev/schedule', ok: true,
    offers: 'Sponsored articles, in-feed ads, homepage sponsor bar, Digest newsletter', reach: 'Millions of developers; 2M+ monthly impressions upward',
    subject: 'Document360 Lotus: launch-week campaign on daily.dev',
    body: `Hello daily.dev team,

In the first week of January we launch Document360 Lotus: docs as code, with GitHub and Document360 synced both ways.

We would like a launch-week campaign targeted at developers working with GitHub and documentation: a sponsored article, in-feed placements or a homepage sponsor bar, and a slot in the Digest newsletter.

Could you share package options, pricing and January availability?`,
  },
  {
    name: 'DEV Community', url: 'https://dev.to', page: 'https://dev.to/advertise',
    email: 'partners@dev.to', ok: true,
    offers: 'Takeover banner with dedicated post, native sidebar ads, newsletter, DEV Challenges', reach: 'Millions of developers',
    subject: 'DEV Takeover for the Document360 Lotus launch',
    body: `Hi DEV team,

Document360 launches Document360 Lotus in the first week of January. It brings docs as code to the whole team: Markdown in GitHub, synced both ways with Document360.

DEV is where developers write in Markdown every day, so the fit is natural. We would like a launch-week Takeover linked to a dedicated DEV post, newsletter sponsorship and native sidebar ads. We are also open to a docs-as-code DEV Challenge.

Could you share availability for the week of 4 January and the commercial details?`,
  },
  {
    name: 'TLDR (Dev, DevOps)', url: 'https://tldr.tech', page: 'https://advertise.tldr.tech/',
    email: 'Form only: advertise.tldr.tech/book-a-campaign', ok: true,
    offers: 'Newsletter primary, secondary and quick-link placements', reach: 'TLDR Dev 480K; TLDR DevOps 370K subscribers',
    subject: 'Primary placement in TLDR Dev, week of 4 January',
    body: `Hello TLDR team,

We are launching Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways.

We would like a primary placement in TLDR Dev, and ideally TLDR DevOps, during the week of 4 January.

Could you confirm availability, rates and copy deadlines for those dates?`,
  },
  {
    name: 'Write the Docs', url: 'https://www.writethedocs.org', page: 'https://www.writethedocs.org/sponsorship/',
    email: 'sponsorship@writethedocs.org', ok: true,
    offers: 'Newsletter sponsor, site sidebar ad, footer backlink, Slack announcement', reach: '27K+ Slack members; 12K+ newsletter',
    subject: 'January sponsorship: Document360 Lotus',
    body: `Hello Write the Docs team,

Document360 launches Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways, so writers work in an editor while documentation stays in the repository.

The docs-as-code community started here, and we would like to support it at launch. We are interested in the January newsletter sponsorship, a sidebar ad, a footer listing and a Slack #announcements post.

Could you confirm January availability and the asset deadline? We understand newsletter assets are due by the end of December.`,
    note: 'Book this first: the January newsletter goes out in launch week and assets are due by the end of December.',
  },
  {
    name: 'Smashing Magazine', url: 'https://www.smashingmagazine.com', page: 'https://www.smashingmagazine.com/advertise/',
    email: 'advertising@smashingmagazine.com', ok: true,
    offers: 'Sponsored article with links, display ads, newsletter, social', reach: '240K+ monthly uniques; 175K newsletter',
    subject: 'Sponsored article and newsletter: Document360 Lotus launch',
    body: `Hello Smashing team,

In the first week of January we launch Document360 Lotus: docs as code, with GitHub and Document360 synced both ways.

We would like to work with you on a sponsored article on keeping product documentation in step with the codebase, supported by a newsletter placement and display ads during launch week.

Could you share January availability, rates and the editorial timeline for a sponsored article?`,
  },
  {
    name: 'Cooperpress (JavaScript Weekly, Node Weekly)', url: 'https://cooperpress.com', page: 'https://cooperpress.com/advertise/',
    email: 'Form only: cooperpress.com/advertise', ok: true,
    offers: 'Newsletter sponsorships across titles', reach: '450K+ developers; JavaScript Weekly 170K+',
    subject: 'Newsletter sponsorship enquiry: Document360 Lotus, early January',
    body: `Hello Cooperpress team,

Document360 launches Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways.

We would like to sponsor JavaScript Weekly and Node Weekly around launch, and possibly Frontend Focus. We understand slots are booked by quarter, so we are reaching out early.

Could you share Q1 availability and rates, starting the week of 4 January if possible?`,
  },
  {
    name: 'ByteByteGo', url: 'https://blog.bytebytego.com', page: 'https://blog.bytebytego.com/p/newsletter-sponsorships',
    email: 'hi@bytebytego.com', ok: true,
    offers: 'Newsletter sponsorship', reach: '1M+ readers; 94% engineering',
    subject: 'Newsletter sponsorship: Document360 Lotus launch',
    body: `Hi ByteByteGo team,

In the first week of January we launch Document360 Lotus: docs as code, with GitHub and Document360 synced both ways.

Your readers value clear technical explanation, and documentation that stays accurate is part of good system design. We would like a sponsorship in the first January issue.

Could you share availability and rates for that issue?`,
  },
  {
    name: 'Changelog', url: 'https://changelog.com', page: 'https://changelog.com/sponsor',
    email: 'adam@changelog.com', ok: true,
    offers: 'Changelog News podcast and newsletter, podcast spots', reach: '100K developers/week; 22K+ newsletter',
    subject: 'Changelog News sponsorship, week of 4 January',
    body: `Hi Adam,

Document360 launches Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways. Your audience lives in GitHub, which makes Changelog an ideal launch partner.

We would like the Changelog News sponsorship for the week of 4 January, and we are open to an Endorsement spot on the podcast.

Is that week available? Please share the details.`,
  },
  {
    name: "I'd Rather Be Writing (Tom Johnson)", url: 'https://idratherbewriting.com', page: 'https://idratherbewriting.com/advertising/',
    email: 'tomjoht@gmail.com (from the contact page)', ok: true,
    offers: 'Product Q&A post, inline/sidebar/footer ads with links, newsletter sponsor', reach: '454K page views (2025); 7.2K newsletter',
    subject: "Sponsorship on I'd Rather Be Writing: Document360 Lotus",
    body: `Hi Tom,

Document360 launches Document360 Lotus in the first week of January: docs as code, with GitHub and Document360 synced both ways, so writers work in an editor while documentation stays in the repository.

Your readers are the writers who make this decision. We would like to book a sidebar ad, a newsletter sponsor summary in early January and, if it suits you, a Product Q&A post.

Could you confirm availability for January?`,
    note: 'Use only the address on the contact page. The same page lists fake addresses for bots (for example guestposts@); do not use them. Tom does not accept guest posts.',
  },
  {
    name: 'API Changelog', url: 'https://apichangelog.substack.com', page: 'https://apichangelog.substack.com/p/sponsors',
    email: 'sponsors@apichangelog.com', ok: true,
    offers: 'Newsletter sponsorship', reach: '2K+ API professionals',
    subject: 'Newsletter sponsorship: Document360 Lotus, January',
    body: `Hi Bruno,

In the first week of January Document360 launches Document360 Lotus: docs as code, with GitHub and Document360 synced both ways, for teams that keep API documentation next to their code.

We would like to sponsor API Changelog during launch week.

Could you share availability and the commercial details for early January?`,
  },
];

EXT.push({
  name: 'Console.dev', url: 'https://console.dev', page: 'https://console.dev/advertise',
  email: 'advertise@console.dev', ok: true,
  offers: 'Newsletter main ad or contents-only ad (two slots per edition)', reach: '30K+ experienced engineers and engineering leaders',
});

// v7.1: emails are a short partnership request. No product or launch is named; they ask only for
// commercial details for the first week of January.
const FIT = {
  'The New Stack': ['Hi The New Stack team,', 'Your readers build and run cloud-native platforms, which makes The New Stack a strong fit for us.'],
  'InfoQ': ['Hello InfoQ team,', "InfoQ's community of architects and senior engineers is exactly the audience we want to reach."],
  'DZone': ['Hi DZone team,', "DZone's practitioner community is a natural fit for our audience."],
  'DevOps.com (Techstrong)': ['Hi Parker,', 'DevOps.com reaches the engineering teams we work with every day.'],
  'HackerNoon': ['Hello HackerNoon team,', "HackerNoon's developer readership is one we would like to reach."],
  'SD Times': ['Hello SD Times team,', 'SD Times speaks directly to the development leaders we serve.'],
  'InfoWorld (Foundry)': ['Hello InfoWorld team,', "InfoWorld's developer and architect audience is a strong match for us."],
  'LeadDev': ['Hello LeadDev team,', "LeadDev's engineering-leader community is exactly who we want to reach."],
  'DEVOPSdigest': ['Hi Pete,', "DEVOPSdigest's coverage of DevOps tooling is closely aligned with our audience."],
  'Developer Tech News (TechForge)': ['Hello Developer Tech team,', "Developer Tech's readership is a good match for our audience."],
  'daily.dev': ['Hello daily.dev team,', 'daily.dev reaches developers where they discover new tools every day.'],
  'DEV Community': ['Hi DEV team,', 'DEV is where much of our developer audience reads and writes.'],
  'TLDR (Dev, DevOps)': ['Hello TLDR team,', 'TLDR Dev reaches the working engineers we want to be in front of.'],
  'Write the Docs': ['Hello Write the Docs team,', 'Write the Docs is the home community for the documentation professionals we serve.'],
  'Smashing Magazine': ['Hello Smashing team,', "Smashing Magazine's web developer audience is a strong fit for us."],
  'Cooperpress (JavaScript Weekly, Node Weekly)': ['Hello Cooperpress team,', 'Your weekly newsletters reach the developers we most want to talk to.'],
  'ByteByteGo': ['Hi ByteByteGo team,', 'Your readers care about clear technical thinking, which matches our audience well.'],
  'Changelog': ['Hi Adam,', "Changelog's open-source and developer audience is a strong fit for us."],
  "I'd Rather Be Writing (Tom Johnson)": ['Hi Tom,', 'Your readers are the technical writers and API documentation teams we serve.'],
  'API Changelog': ['Hi Bruno,', 'Your readers are the API producers and documentation teams we serve.'],
  'Console.dev': ['Hello Console team,', 'Your readers are experienced engineers looking for their next tool, which is exactly our audience.'],
};
const SHORT = n => n.replace(/ \(.*\)$/, '');
for (const s of [...PR, ...EXT]) {
  const f = FIT[s.name]; must(f, 'fit for ' + s.name);
  s.subject = `Proposal for partnership: Document360 and ${SHORT(s.name)}`;
  s.body = `${f[0]}

I lead marketing at Document360. We are looking to partner with ${SHORT(s.name)} in the first week of January. ${f[1]}

Would you be open to sharing your commercial details, including formats, rates and availability for that week? That will help us get the conversation going.`;
  if (s.name === 'DEVOPSdigest') delete s.note;
}

// ---------------------------------------------------------------- markdown
const cell = s => String(s).replace(/\|/g, '/');
const table = list => `| # | Website | Link | Email | Collaboration offered | Reach |
| --- | --- | --- | --- | --- | --- |
${list.map((s, i) => `| ${i + 1} | **${cell(s.name)}** | [${s.url.replace('https://', '')}](${s.page}) | ${cell(s.email)}${s.ok ? '' : ' ⚠️ unverified'} | ${cell(s.offers)} | ${cell(s.reach)} |`).join('\n')}`;
const quote = t => t.split('\n').map(l => (l ? '> ' + l : '>')).join('\n');
const emails = (list, start) => list.map((s, i) => `### ${start + i}. ${s.name}

**To:** ${s.email}${s.ok ? '' : ' (unverified: check on the site first)'}
**Subject:** ${s.subject}${s.note ? `\n\n**Note:** ${s.note}` : ''}

${quote(s.body + '\n\n' + SIGN)}
`).join('\n');

const MD = `## PR and developer outreach: 21 sites for the first week of January

Twenty-one sites where developers read and engage, each with a published route to collaborate. Ten are PR and developer media sites. Eleven are developer community sites, newsletters and docs communities. None is a Document360 competitor or a vendor blog.

**Goal:** a dedicated blog post, a backlink, a site widget or ad placement, and a newsletter mention, live in the first week of January (week of 4 January 2027).

**How to use this list**

- Send the emails now. Most sites book January placements in December.
- Each email is a short partnership proposal. It names Document360 only, not the product or the launch, and asks for commercial details for the first week of January. Replace \`[Your name]\` before sending.
- "Form only" means the site publishes no email. Paste the email body into its form.
- Every contact was checked on the site's own page on 11 December 2026, except DZone, whose site blocks automated checks.
- Share product and launch details only after a site replies with its commercial details.
- **Book first:** Write the Docs (January newsletter assets are due by the end of December), TLDR, Cooperpress and Changelog (one sponsor a week).
- **Competitors already sponsor here:** documentation tools have sponsored Write the Docs and API Changelog, so book these early.

## PR and media sites

${table(PR)}

## External developer community sites

${table(EXT)}

## Outreach emails: PR and media sites

${emails(PR, 1)}
## Outreach emails: developer community sites

${emails(EXT, 11)}
## Your shortlist, mapped

| Shortlist outlet | Where it is here |
| --- | --- |
| The New Stack | PR #1 (ask about a sponsor-contributed article; about two weeks from submission to publication) |
| TLDR (Dev, Tech, AI) | Community #3 |
| Changelog | Community #8 |
| Write the Docs | Community #4 |
| Hacker News | Not emailed: earned only, see below |
| InfoQ | PR #2 |
| daily.dev | Community #1 |
| Console.dev | Community #11 (new) |
| HackerNoon | PR #5 |
| DEV Community | Community #2 |

**Hacker News:** there is nothing to buy and no partnership contact. The only published email, hn@ycombinator.com, reaches the moderators and is not for commercial requests. Plan a Show HN post by the engineer who built the product, with a try-it-now link and a technical write-up.

## Not included, and why

- **Nordic APIs:** new partnerships are paused while it plans 2027.
- **The Register and DevClass:** good fit, but the site blocks automated checks. Confirm news@theregister.com by hand if you want it.
- **SitePoint, Container Journal, ADTmag:** the sites blocked automated checks.
- **Hacker Newsletter and DevOps Weekly:** no sponsor page.
- **Read the Docs:** a documentation-hosting product, so it competes with Document360.
- **Alternates:** Pointer (55K engineering leaders, suraj@pointer.io); Bytes.dev (sponsor@fireship.dev).
`;

// ---------------------------------------------------------------- write into the command center
let h = fs.readFileSync(IDX, 'utf8');
const crlf = h.includes('\r\n');
if (crlf) h = h.replace(/\r\n/g, '\n');

const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const asset = {
  id: ID, title: TITLE, cat: 'content', catLabel: 'Content and SEO', phase: 'warm', phaseLabel: 'Warm the crowd',
  channel: 'PR media, developer newsletters and communities', audience: 'Developers, DevOps, technical writers',
  summary: 'Ten PR and developer media sites and eleven developer communities, with contact emails and a short partnership email for each, asking for commercial details for the first week of January.',
  link: null, linkLabel: null, img: null, date: '2026-12-14', dateLabel: 'From 14 Dec 2026',
};

// ASSETS
const aStart = h.indexOf('ASSETS = [') + 9;
let d = 0, aEnd = 0;
for (let k = aStart; k < h.length; k++) { if (h[k] === '[') d++; else if (h[k] === ']') { d--; if (!d) { aEnd = k + 1; break; } } }
let ASSETS = JSON.parse(h.slice(aStart, aEnd)).filter(a => a.id !== ID);
const before = ASSETS.findIndex(a => a.id === 'ph-launch');
must(before > -1, 'ph-launch asset');
ASSETS.splice(before, 0, asset);
h = h.slice(0, aStart) + JSON.stringify(ASSETS).replace(/":/g, '": ').replace(/,"/g, ', "') + h.slice(aEnd);

// Markdown block
const open = `<script type="text/plain" id="md-${ID}">`;
if (h.includes(open)) {
  const s = h.indexOf(open), e = h.indexOf('</script>', s);
  h = h.slice(0, s + open.length) + MD + h.slice(e);
} else {
  const ref = h.indexOf('<script type="text/plain" id="md-ph-launch">'); must(ref > -1, 'md ph-launch');
  h = h.slice(0, ref) + open + MD + '</script>' + h.slice(ref);
}

// Card: clone the ph-launch card structure
const removeBlock = (startMark, endMark) => {
  const s = h.indexOf(startMark); if (s < 0) return;
  const e = h.indexOf(endMark, s) + endMark.length; h = h.slice(0, s) + h.slice(e);
};
removeBlock(`<article class="card" data-id="${ID}"`, '</article>');
removeBlock(`<li class="sc-row" data-id="${ID}"`, '</li>');
{
  const s = h.indexOf('<article class="card" data-id="ph-launch"'); must(s > -1, 'card ph-launch');
  const e = h.indexOf('</article>', s) + 10;
  const tpl = h.slice(s, e);
  const contentCard = h.indexOf('<article class="card" data-id="blog"');
  const cs = h.indexOf('<span class="cat cat-on-img">', contentCard);
  const catSpan = h.slice(cs, h.indexOf('</span></span>', cs) + 14);
  let c = tpl.split('ph-launch').join(ID)
    .replace(/data-cat="[^"]*"/, 'data-cat="content"').replace(/data-phase="[^"]*"/, 'data-phase="warm"')
    .replace(/data-status="[^"]*"/, 'data-status="not_started"')
    .replace(/data-search="[^"]*"/, `data-search="${esc([TITLE, asset.summary, asset.channel, asset.audience, asset.catLabel].join(' ').toLowerCase())}"`)
    .replace(/data-img="[^"]*"/, 'data-img="hero"')
    .replace(/<span class="cat cat-on-img">[\s\S]*?<\/span><\/span>/, catSpan)
    .replace(/<span class="phase-tag">[^<]*<\/span>/, '<span class="phase-tag">Warm the crowd</span>')
    .replace(/<h3>[\s\S]*?<\/h3>/, `<h3>${esc(TITLE)}</h3>`)
    .replace(/<p class="sum">[\s\S]*?<\/p>/, `<p class="sum">${esc(asset.summary)}</p>`)
    .replace(/<dl class="facts">[\s\S]*?<\/dl>/, `<dl class="facts"><div><dt>Channel</dt><dd>${esc(asset.channel)}</dd></div><div><dt>Audience</dt><dd>${esc(asset.audience)}</dd></div></dl>`)
    .replace(/aria-label="View full resource: [^"]*"/g, `aria-label="View full resource: ${esc(TITLE)}"`)
    .replace(/aria-label="Notes for [^"]*"/g, `aria-label="Notes for ${esc(TITLE)}"`)
    .replace(/(<span class="date-tag[^"]*">[\s\S]*?<\/svg>)[^<]*/, (_, a) => a.replace('date-tag nodate', 'date-tag') + asset.dateLabel);
  h = h.slice(0, s) + c + '\n' + h.slice(s);
}

// Schedule row: before the first row dated after 14 Dec
{
  const later = ASSETS.filter(a => a.date && a.date > asset.date && h.includes(`<li class="sc-row" data-id="${a.id}"`))
    .sort((a, b) => a.date.localeCompare(b.date));
  const row = `<li class="sc-row" data-id="${ID}"><span class="sc-date">${asset.dateLabel.replace('From ', 'From ')}</span><button class="sc-title" type="button" data-open="${ID}">${esc(TITLE)}</button><span class="sc-st" data-sc="${ID}">Not started</span></li>`;
  must(later.length, 'later schedule row');
  const at = h.indexOf(`<li class="sc-row" data-id="${later[0].id}"`);
  h = h.slice(0, at) + row + h.slice(at);
}

fs.writeFileSync(IDX, crlf ? h.replace(/\n/g, '\r\n') : h);
fs.writeFileSync(path.join(ROOT, 'source', 'content', `${ID}.md`), MD);
console.log('done', PR.length + EXT.length, 'sites');
