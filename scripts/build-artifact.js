// Build the Claude artifact copy of the command center.
//
//   node scripts/build-artifact.js [outDir]     (default: artifact-dist/, git-ignored)
//
// The Vercel site was retired on 2026-12-06. The command center now lives as a
// private Claude artifact (https://claude.ai/artifact/LAGDttmSaxFsVGTDw9hw2C),
// published from the folder this script writes:
//   index.html      the command center, with site-root links made relative
//   landing/        the waitlist landing page
//   newsletters/    both newsletters, with images pointed at the copies beside them
//   assets/brand/   the two brand images the newsletters use
// The Word video-script download links to its copy in this GitHub repo, since
// artifacts cannot serve .docx files.
// The tracker needs no server: in the artifact it stores status and notes in the
// artifact's shared db (the page falls back to /api/tracker, then this browser).
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.resolve(process.argv[2] || path.join(ROOT, "artifact-dist"));
const OLD_HOST = "https://lotus-gtm-updated.vercel.app/";
const REPO_BLOB = "https://github.com/SuryaVenkataSubramanian/Lotus-GTM-Updated/blob/main/";

const copy = (rel, transform) => {
  const src = path.join(ROOT, rel), dst = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  if (!transform) return fs.copyFileSync(src, dst);
  fs.writeFileSync(dst, transform(fs.readFileSync(src, "utf8")));
};

fs.rmSync(OUT, { recursive: true, force: true });

// The Product Hunt maker list names real people, so it stays out of the public repo
// (source/private/ph-makers.json, git-ignored) and is added only to the private artifact.
const MAKERS = path.join(ROOT, "source", "private", "ph-makers.json");
function makersTable() {
  const rows = JSON.parse(fs.readFileSync(MAKERS, "utf8"));
  const cell = v => String(v).replace(/\|/g, "/");
  const day = iso => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const head = "| # | Name | Role | Product | Daily rank | What it does | LinkedIn | Check |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n";
  const line = (r, i) => `| ${i + 1} | ${cell(r[0])} | ${cell(r[1])} | [${cell(r[2])}](${r[3]}) | #${r[5]} on ${day(r[4])} | ${cell(r[6])} | [Profile](${r[7]}) | ${cell(r[8])} |`;
  const dev = rows.slice(0, 36), saas = rows.slice(36);
  return `Makers listed on each product's Product Hunt page whose launch placed in the daily top 5 between September and mid-December 2026. Each product was checked on its own site on 16 December 2026: none is a knowledge base, documentation, help center or wiki tool, and none competes with Document360. Large companies are left out. LinkedIn links come from Y Combinator founder pages, the company's own About or Careers page, or the founder's GitHub profile. Rows with a note in **Check** need a quick look before you send.

### Developer tools (${dev.length})

${head}${dev.map(line).join("\n")}

### SaaS and productivity (${saas.length})

${head}${saas.map((r, i) => line(r, i + dev.length)).join("\n")}
`;
}
const withMakers = s => fs.existsSync(MAKERS)
  ? s.replace(/<!-- makers:start -->[\s\S]*?<!-- makers:end -->/, () => makersTable())
  : s;

// Site-root links ("/newsletters/x", cleanUrls) do not resolve inside an artifact.
copy("index.html", s => withMakers(s)
  .replace(/"link": "\/newsletters\/([a-z0-9-]+)"/g, (_, n) => `"link": "newsletters/${n}.html"`)
  // Artifacts cannot serve .docx files, so the Word download links to GitHub.
  .replace(/"link": "\/downloads\//g, () => `"link": "${REPO_BLOB}downloads/`)
  .replace(/"link": "\/landing"/g, () => `"link": "landing/index.html"`));

copy("landing/index.html");

// Newsletters were written for email, so their images used the old host's
// absolute URLs. In the artifact they point at the copies published beside them.
for (const f of fs.readdirSync(path.join(ROOT, "newsletters"))) {
  const rel = path.join("newsletters", f);
  if (fs.statSync(path.join(ROOT, rel)).isDirectory()) {
    for (const img of fs.readdirSync(path.join(ROOT, rel))) copy(path.join(rel, img));
  } else if (f.endsWith(".html")) {
    copy(rel, s => s.split(OLD_HOST).join("../"));
  }
}
copy("assets/brand/document360-lotus-lockup.png");
copy("assets/brand/lotus-mascot-512.png");

// Sharing outside the organization needs every file to pass a review, which fails on pages that
// carry their images as data: URIs inside a large HTML file. Move each embedded JPEG/PNG into a file
// of its own beside the page (img/<hash>.jpg|png) and point the page at it by relative path.
function externalizeImages(rel) {
  const crypto = require("crypto");
  const file = path.join(OUT, rel), dir = path.join(path.dirname(file), "img");
  let n = 0;
  const html = fs.readFileSync(file, "utf8").replace(/data:image\/(jpeg|png);base64,([A-Za-z0-9+\/=]+)/g, (_, type, b64) => {
    const buf = Buffer.from(b64, "base64");
    const name = crypto.createHash("sha1").update(buf).digest("hex").slice(0, 16) + (type === "png" ? ".png" : ".jpg");
    fs.mkdirSync(dir, { recursive: true });
    if (!fs.existsSync(path.join(dir, name))) { fs.writeFileSync(path.join(dir, name), buf); n++; }
    return "img/" + name;
  });
  if (/data:(image|video|audio|font)\//.test(html)) throw new Error(rel + ": embedded media left after externalizing");
  fs.writeFileSync(file, html);
  console.log(rel + ": " + n + " images moved to " + path.relative(OUT, dir));
}
externalizeImages("index.html");
externalizeImages(path.join("landing", "index.html"));

const left = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.html$/.test(f) && fs.readFileSync(p, "utf8").includes("vercel.app")) left.push(p);
  }
})(OUT);
if (left.length) { console.error("Still pointing at vercel.app:", left); process.exit(1); }
console.log("Artifact folder written to " + OUT);
