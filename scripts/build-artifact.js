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

// Site-root links ("/newsletters/x", cleanUrls) do not resolve inside an artifact.
copy("index.html", s => s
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
