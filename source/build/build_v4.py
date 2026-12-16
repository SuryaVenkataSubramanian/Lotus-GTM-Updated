"""Builds the v4 visual assets for the Lotus GTM kit.

- Document360 Lotus logo lockup (light, on-dark and white versions)
- Two premium newsletters (existing customers; free trial and demo request leads)
  with their hero banners and product shots
- Two paid social ad sets (1200 x 628): GitHub extension customers, and technical writers and PMs
- Preview images and thumbnails for the command center

Run from the repo root:  python -I source/build/build_v4.py
Needs Google Chrome (headless) and Pillow. Web fonts load from Google Fonts.
"""
import html, os, shutil, subprocess, sys, tempfile, time
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
WORK = os.path.join(ROOT, "source", "build", "v4")
IMG = os.path.join(ROOT, "source", "images")
BRAND = os.path.join(ROOT, "assets", "brand")
NLDIR = os.path.join(ROOT, "newsletters")
NLIMG = os.path.join(NLDIR, "img")
ADS = os.path.join(ROOT, "assets", "ads")
SITE = "https://lotus-gtm-updated.vercel.app"
WAITLIST = "https://document360v2.wpengine.com/docs-as-code/"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
MASCOT = os.path.join(BRAND, "lotus-mascot-512.png")

for d in (WORK, NLIMG, os.path.join(ADS, "customers"), os.path.join(ADS, "writers-pms")):
    os.makedirs(d, exist_ok=True)


def furl(p):
    return "file:///" + os.path.abspath(p).replace("\\", "/")


def shot(html_text, out, w, h, scale=1, transparent=False, name="page"):
    """Render HTML with headless Chrome and save a PNG screenshot."""
    src = os.path.join(WORK, name + ".html")
    with open(src, "w", encoding="utf-8") as fh:
        fh.write(html_text)
    if os.path.exists(out):
        os.remove(out)
    prof = tempfile.mkdtemp(prefix="lotus-chrome-")
    args = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
            "--no-default-browser-check", "--user-data-dir=" + prof, "--window-size=%d,%d" % (w, h),
            "--force-device-scale-factor=%s" % scale, "--virtual-time-budget=8000",
            "--allow-file-access-from-files", "--screenshot=" + out, furl(src)]
    if transparent:
        args.insert(2, "--default-background-color=00000000")
    p = subprocess.Popen(args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    t0, last = time.time(), -1
    while time.time() - t0 < 90:
        time.sleep(0.5)
        if p.poll() is not None and os.path.exists(out):
            break
        if os.path.exists(out):
            sz = os.path.getsize(out)
            if sz == last and sz > 0:
                break
            last = sz
    try:
        p.kill()
    except Exception:
        pass
    time.sleep(0.3)
    shutil.rmtree(prof, ignore_errors=True)
    if not os.path.exists(out):
        sys.exit("render failed: " + out)
    return out


def crop_alpha(path, pad=4):
    im = Image.open(path).convert("RGBA")
    box = im.getchannel("A").getbbox()
    im = im.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(im.width, box[2] + pad), min(im.height, box[3] + pad)))
    im.save(path)
    return im.size


def crop_bottom(path, bg, margin=0):
    im = Image.open(path).convert("RGB")
    px = im.load()
    y = im.height - 1
    while y > 0 and all(abs(a - b) < 6 for x in range(0, im.width, 7) for a, b in zip(px[x, y], bg)):
        y -= 1
    im.crop((0, 0, im.width, min(im.height, y + 1 + margin))).save(path)


def to_jpg(src, dst, width=None, height=None, quality=86, top_crop=None):
    im = Image.open(src).convert("RGB")
    if top_crop:
        im = im.crop((0, 0, im.width, min(im.height, int(im.width * top_crop[1] / top_crop[0]))))
    if width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dst, "JPEG", quality=quality, optimize=True, progressive=True)


FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700&'
         'family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@400;500;600;700;800&display=block" rel="stylesheet">')

# ---------------------------------------------------------------- lockup
LOCK_CSS = {
    "light": "background:linear-gradient(92deg,#7300d6 0%,#a43be8 48%,#f0469a 100%)",
    "dark": "background:linear-gradient(92deg,#c9a6ff 0%,#e48cff 48%,#ff8fc7 100%)",
    "white": "background:linear-gradient(92deg,#ffffff,#ffffff)",
}


def lockup(variant):
    out = os.path.join(BRAND, {"light": "document360-lotus-lockup.png", "dark": "document360-lotus-lockup-on-dark.png",
                               "white": "document360-lotus-lockup-white.png"}[variant])
    page = f"""<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>
html,body{{margin:0;background:transparent}}
.l{{display:inline-flex;align-items:center;gap:11px;padding:6px 8px;white-space:nowrap;font:800 36px/1.15 'Plus Jakarta Sans',sans-serif;letter-spacing:-.5px}}
.l img{{width:52px;height:52px;filter:drop-shadow(0 3px 6px rgba(115,0,214,.25))}}
.l span{{{LOCK_CSS[variant]};-webkit-background-clip:text;background-clip:text;color:transparent;padding:2px 0 6px}}
</style></head><body><div class="l"><img src="{furl(MASCOT)}" alt=""><span>Document360 Lotus</span></div></body></html>"""
    shot(page, out, 520, 90, scale=3, transparent=True, name="lockup-" + variant)
    return crop_alpha(out, 6)


# ---------------------------------------------------------------- shared visual pieces
GH_ICON = ('<svg viewBox="0 0 16 16" width="SZ" height="SZ" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 '
           '5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52'
           '-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82'
           '-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1'
           '.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46'
           '.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>')


def gh(sz):
    return GH_ICON.replace("SZ", str(sz))


BASE_CSS = """
*{box-sizing:border-box}html,body{margin:0}
body{font-family:'Google Sans Flex','Inter',sans-serif;-webkit-font-smoothing:antialiased}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.10) 1px,transparent 1.2px);background-size:22px 22px;
  -webkit-mask-image:radial-gradient(ellipse at 70% 40%,#000 0%,transparent 70%);mask-image:radial-gradient(ellipse at 70% 40%,#000 0%,transparent 70%)}
.glow{position:absolute;border-radius:50%;filter:blur(70px)}
.grad-t{background:linear-gradient(92deg,#b58cff 0%,#e07bff 45%,#ff7ab8 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.grad-t-l{background:linear-gradient(92deg,#7300d6 0%,#a43be8 45%,#f0469a 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.chip{display:inline-flex;align-items:center;gap:10px;border-radius:999px;font-weight:600;white-space:nowrap}
.win{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 40px 80px -20px rgba(40,0,90,.45),0 0 0 1px rgba(255,255,255,.12)}
.win .bar{height:34px;background:#f4f2f8;display:flex;align-items:center;gap:7px;padding:0 14px;border-bottom:1px solid #e9e6f0}
.win .bar i{width:11px;height:11px;border-radius:50%;background:#e2dde9}
.win .bar b{margin-left:14px;font:600 13px 'Inter',sans-serif;color:#77727f;letter-spacing:.1px}
.win img{display:block;width:100%}
"""


def sync_pill(dark=True, size=1.0):
    fg = "#fff" if dark else "#18181b"
    bg = "rgba(255,255,255,.08)" if dark else "#fff"
    bd = "rgba(255,255,255,.16)" if dark else "#e9e3f5"
    s = size
    return (f'<div class="chip" style="padding:{10*s}px {18*s}px;font-size:{17*s}px;color:{fg};background:{bg};border:1px solid {bd};'
            f'backdrop-filter:blur(8px)">{gh(int(20*s))}<span>GitHub</span>'
            f'<span style="font-size:{20*s}px" class="{"grad-t" if dark else "grad-t-l"}">&#8644;</span>'
            f'<img src="{furl(os.path.join(BRAND, "lotus-mascot-512.png"))}" style="width:{22*s}px;height:{22*s}px"><span>Document360</span></div>')


# ---------------------------------------------------------------- email hero banners (620 x 350 shown, 2x rendered)
def hero_banner(out, eyebrow, line1, line2, sub):
    page = f"""<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>{BASE_CSS}
.b{{position:relative;width:620px;height:350px;overflow:hidden;background:#0d0d12;color:#fff}}
.txt{{position:absolute;left:36px;top:34px;width:370px;z-index:3}}
.eb{{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 7px;border-radius:999px;background:rgba(255,255,255,.08);
  border:1px solid rgba(255,255,255,.16);font-size:11.5px;font-weight:600;letter-spacing:.2px}}
.eb img{{width:20px;height:20px}}
h1{{margin:16px 0 0;font-size:28px;line-height:1.1;letter-spacing:-.9px;font-weight:700}}
p{{margin:12px 0 0;font-size:14px;line-height:1.45;color:#c9c6d6;width:330px}}
.m{{position:absolute;right:18px;top:40px;width:250px;z-index:2;filter:drop-shadow(0 25px 40px rgba(115,0,214,.55))}}
.ring{{position:absolute;right:-6px;top:22px;width:300px;height:300px;border-radius:50%;border:1px solid rgba(255,255,255,.08);z-index:1}}
.ring.r2{{right:-46px;top:-18px;width:380px;height:380px;border-color:rgba(255,255,255,.05)}}
.sp{{position:absolute;left:36px;bottom:30px;z-index:3}}
.beam{{position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,#5b5bf5,#a43be8 45%,#ee3f9b)}}
</style></head><body><div class="b">
<div class="glow" style="width:340px;height:340px;right:-20px;top:-10px;background:#7300d6;opacity:.75"></div>
<div class="glow" style="width:240px;height:240px;right:150px;top:170px;background:#f0469a;opacity:.45"></div>
<div class="glow" style="width:220px;height:220px;left:-80px;top:-90px;background:#530df0;opacity:.35"></div>
<div class="dots"></div><div class="ring"></div><div class="ring r2"></div>
<img class="m" src="{furl(MASCOT)}" alt="">
<div class="txt"><span class="eb"><img src="{furl(MASCOT)}">{html.escape(eyebrow)}</span>
<h1>{html.escape(line1)}<br><span class="grad-t">{html.escape(line2).replace("|", "<br>")}</span></h1><p>{html.escape(sub)}</p></div>
<div class="sp">{sync_pill(True, .72)}</div><div class="beam"></div>
</div></body></html>"""
    shot(page, out, 620, 350, scale=2, name="hero-" + os.path.basename(out)[:-4])


# ---------------------------------------------------------------- framed product shot (620 x 360 shown, 2x)
def product_shot(out, screenshot, tag):
    page = f"""<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>{BASE_CSS}
.p{{position:relative;width:620px;height:360px;overflow:hidden;background:linear-gradient(160deg,#f6f0ff 0%,#fbeaf5 100%)}}
.win{{position:absolute;left:46px;top:34px;width:528px}}
.m{{position:absolute;right:16px;bottom:-8px;width:120px;filter:drop-shadow(0 18px 28px rgba(115,0,214,.4))}}
.tag{{position:absolute;left:24px;bottom:22px;padding:9px 15px;background:#0d0d12;color:#fff;font-size:13px;box-shadow:0 12px 24px -8px rgba(13,13,18,.5)}}
.tag b{{width:18px;height:18px;border-radius:50%;background:linear-gradient(135deg,#7300d6,#f0469a);display:inline-grid;place-items:center;font-size:11px}}
</style></head><body><div class="p">
<div class="glow" style="width:300px;height:300px;right:-60px;top:-80px;background:#d9b8ff;opacity:.8"></div>
<div class="win"><div class="bar"><i></i><i></i><i></i><b>Document360 &middot; Lotus</b></div><img src="{furl(os.path.join(IMG, screenshot))}"></div>
<img class="m" src="{furl(MASCOT)}"><span class="chip tag"><b>&#10003;</b>{html.escape(tag)}</span>
</div></body></html>"""
    shot(page, out, 620, 360, scale=2, name="product-" + os.path.basename(out)[:-4])


# ---------------------------------------------------------------- email HTML
def esc(s):
    return html.escape(s, quote=False)


F = "font-family:'Inter',Arial,Helvetica,sans-serif;"


def email(c, preview=False):
    img = (lambda n: furl(os.path.join(NLIMG, n))) if preview else (lambda n: f"{SITE}/newsletters/img/{n}")
    lock = furl(os.path.join(BRAND, "document360-lotus-lockup.png")) if preview else f"{SITE}/assets/brand/document360-lotus-lockup.png"
    mascot = furl(MASCOT) if preview else f"{SITE}/assets/brand/lotus-mascot-512.png"
    cta = lambda pos: f"{WAITLIST}?utm_source=email&amp;utm_medium=newsletter&amp;utm_campaign=lotus-waitlist&amp;utm_content={c['utm']}_{pos}"
    greet = "Hi Alex," if preview else '{% if people.first-name != "None" %}Hi {{ people.first-name }},{% else %}Hi There,{% endif %}'
    P = f'margin:0 0 16px 0;{F}font-size:17px;line-height:1.65;color:#4a4a55;'
    story = "".join(f'<p style="{P}">{s}</p>' for s in c["story"])
    after = "".join(f'<p style="{P}">{s}</p>' for s in c["after"])

    def pill(t):
        return (f'<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td style="background-color:#f3e8ff;border-radius:20px;'
                f'padding:6px 13px;{F}font-size:11px;font-weight:700;color:#7300d6;letter-spacing:1px;text-transform:uppercase;">{t}</td></tr></table>')

    H2 = f'margin:12px 0 12px 0;{F}font-size:23px;line-height:1.25;font-weight:800;color:#0d0d12;letter-spacing:-0.4px;'
    rows = ""
    for i, (m, a, b) in enumerate(c["table"]):
        last = i == len(c["table"]) - 1
        bb = "" if last else "border-bottom:1px solid #eeeaf5;"
        bg = "background-color:#faf7ff;" if last else ""
        rows += (f'<tr><td class="compare-td" style="padding:13px 14px;{F}font-size:14px;line-height:1.45;color:#0d0d12;font-weight:700;{bb}{bg}">{esc(m)}</td>'
                 f'<td class="compare-td" style="padding:13px 14px;{F}font-size:14px;line-height:1.45;color:#6b6b76;{bb}{bg}">{esc(a)}</td>'
                 f'<td class="compare-td" style="padding:13px 14px;{F}font-size:14px;line-height:1.45;color:#6b00c9;font-weight:700;{bb}{bg}background-color:#fbf8ff;">{esc(b)}</td></tr>')
    th = f'padding:14px;{F}font-size:13px;font-weight:600;color:#ffffff;letter-spacing:0.3px;'
    things = ""
    for i, (emo, t, d) in enumerate(c["things"]):
        bb = "" if i == len(c["things"]) - 1 else "border-bottom:1px solid #eeeaf5;"
        things += (f'<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="{bb}"><tr>'
                   f'<td valign="top" width="54" style="padding:24px 0;"><div style="width:40px;height:40px;border-radius:12px;background-color:#f3e8ff;'
                   f'text-align:center;font-size:20px;line-height:40px;">{emo}</div></td>'
                   f'<td valign="top" style="padding:24px 0;"><p style="margin:0 0 6px 0;{F}font-size:17px;line-height:1.35;font-weight:700;color:#0d0d12;">{esc(t)}</p>'
                   f'<p style="margin:0;{F}font-size:16px;line-height:1.6;color:#4a4a55;">{d}</p></td></tr></table>')

    return f"""<!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>{esc(c['subject'])}</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch><o:AllowPNG/></o:OfficeDocumentSettings></xml><![endif]-->
<!--[if !mso]><!--><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet" type="text/css"><!--<![endif]-->
<style>
body,table,td,a{{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}}
table,td{{mso-table-lspace:0pt;mso-table-rspace:0pt}}
img{{-ms-interpolation-mode:bicubic;border:0;outline:none;text-decoration:none;height:auto;line-height:100%;display:block}}
table{{border-collapse:collapse!important}}
body{{margin:0!important;padding:0!important;width:100%!important;background-color:#f5f0ff}}
a[x-apple-data-detectors]{{color:inherit!important;text-decoration:none!important;font-size:inherit!important;font-family:inherit!important;font-weight:inherit!important;line-height:inherit!important}}
u+#body a{{color:inherit;text-decoration:none}}
@media only screen and (max-width:620px){{
 .container{{width:100%!important;max-width:100%!important}}
 .px-mob{{padding-left:20px!important;padding-right:20px!important}}
 .h1-mob{{font-size:21px!important;line-height:1.25!important}}
 .compare-th{{padding:10px 8px!important;font-size:11px!important}}
 .compare-td{{padding:10px 8px!important;font-size:12px!important}}
 .tagline{{display:none!important}}
 .cta-m{{display:none!important}}
 .cta-pad{{padding:30px 22px!important}}
}}
</style>
</head>
<body id="body" style="margin:0;padding:0;background-color:#f5f0ff;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f5f0ff;opacity:0;">{esc(c['preheader'])} &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f5f0ff;">
<tr><td align="center" style="padding:20px 12px 24px 12px;">

<!-- Header: Document360 Lotus lockup + tagline -->
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="620" class="container" style="width:620px;max-width:620px;">
<tr>
<td align="left" valign="middle" style="padding:6px 4px 16px 4px;"><a href="{cta('logo')}" target="_blank"><img src="{lock}" width="200" alt="Document360 Lotus" style="display:block;width:200px;max-width:200px;height:auto;border:0;"></a></td>
<td align="right" valign="middle" class="tagline" style="padding:6px 4px 16px 4px;{F}font-size:12.5px;font-weight:700;font-style:italic;color:#7300d6;">{esc(c['tagline'])}</td>
</tr>
</table>

<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="620" class="container" style="width:620px;max-width:620px;background-color:#ffffff;border-radius:20px;overflow:hidden;">

<!-- Hero banner -->
<tr><td align="center" valign="top" style="padding:0;background-color:#0d0d12;line-height:0;font-size:0;">
<a href="{cta('hero')}" target="_blank"><img src="{img(c['hero'])}" width="620" alt="{esc(c['hero_alt'])}" style="display:block;width:100%;max-width:620px;height:auto;border:0;color:#ffffff;{F}font-size:16px;line-height:22px;text-align:center;"></a>
</td></tr>

<!-- Story -->
<tr><td class="px-mob" style="padding:36px 36px 8px 36px;">
<p style="margin:0 0 16px 0;{F}font-size:17px;line-height:1.6;color:#0d0d12;font-weight:600;">{greet}</p>
{story}
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin:6px 0 22px 0;"><tr>
<td width="4" style="background-color:#c026d3;border-radius:4px;font-size:0;line-height:0;">&nbsp;</td>
<td style="padding:2px 0 2px 18px;{F}font-size:18px;line-height:1.6;color:#0d0d12;font-style:italic;font-weight:600;">{c['quote']}</td>
</tr></table>
{after}
</td></tr>

<!-- The difference, side by side -->
<tr><td class="px-mob" style="padding:18px 36px 0 36px;">
{pill('&#9889; The difference, side by side')}
<p class="h1-mob" style="{H2}">{esc(c['table_h'])}</p>
<p style="margin:0;{F}font-size:17px;line-height:1.6;color:#4a4a55;">{esc(c['table_intro'])}</p>
</td></tr>
<tr><td class="px-mob" style="padding:18px 36px 0 36px;">
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #eeeaf5;border-radius:14px;border-collapse:separate;overflow:hidden;">
<tr>
<td class="compare-th" width="28%" style="background-color:#0d0d12;{th}">The moment</td>
<td class="compare-th" width="34%" style="background-color:#0d0d12;{th}">{esc(c['col_a'])}</td>
<td class="compare-th" width="38%" style="background-color:#7300d6;background-image:linear-gradient(92deg,#7300d6,#c026d3);{th}">{esc(c['col_b'])}</td>
</tr>
{rows}
</table>
</td></tr>

<!-- Product shot -->
<tr><td class="px-mob" style="padding:30px 36px 0 36px;">
<img src="{img(c['product'])}" width="548" alt="{esc(c['product_alt'])}" style="display:block;width:100%;max-width:548px;height:auto;border:0;border-radius:14px;">
<p style="margin:10px 0 0 0;{F}font-size:13px;line-height:1.5;color:#7d7d85;text-align:center;">{esc(c['product_cap'])}</p>
</td></tr>

<!-- Three things -->
<tr><td class="px-mob" style="padding:34px 36px 0 36px;">
{pill('&#128161; Three things worth knowing')}
<p class="h1-mob" style="{H2}margin-bottom:0;">{esc(c['things_h'])}</p>
</td></tr>
<tr><td class="px-mob" style="padding:4px 36px 4px 36px;">{things}</td></tr>

<!-- CTA band -->
<tr><td class="px-mob" style="padding:16px 24px 28px 24px;">
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#5b16d6;background-image:linear-gradient(120deg,#530df0 0%,#8b2cf5 50%,#e0479e 100%);border-radius:18px;">
<tr>
<td class="cta-pad" valign="middle" style="padding:34px 8px 34px 30px;">
<p style="margin:0 0 6px 0;{F}font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#f3d9ff;">{esc(c['cta_eb'])}</p>
<p style="margin:0 0 10px 0;{F}font-size:24px;line-height:1.2;font-weight:800;color:#ffffff;letter-spacing:-0.4px;">{esc(c['cta_h'])}</p>
<p style="margin:0 0 22px 0;{F}font-size:15px;line-height:1.55;color:#f1e8ff;">{c['cta_p']}</p>
<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="#ffffff" style="border-radius:999px;">
<a href="{cta('footer')}" target="_blank" style="display:inline-block;padding:0 26px;{F}font-size:16px;font-weight:700;line-height:48px;color:#5b16d6;text-decoration:none;border-radius:999px;">{esc(c['cta_btn'])} &rarr;</a>
</td></tr></table>
<p style="margin:14px 0 0 0;{F}font-size:13px;line-height:1.5;color:#ead9ff;">{esc(c['cta_note'])}</p>
</td>
<td class="cta-m" width="150" valign="bottom" align="right" style="padding:0 18px 0 0;line-height:0;font-size:0;"><img src="{mascot}" width="140" alt="" style="display:block;width:140px;height:auto;border:0;"></td>
</tr></table>
</td></tr>
</table>

<!-- Footer -->
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="620" class="container" style="width:620px;max-width:620px;">
<tr><td class="px-mob" align="center" style="padding:24px 32px 8px 32px;">
<p style="margin:0;{F}font-size:13px;line-height:1.6;color:#6b7180;text-align:center;">If you no longer wish to receive these emails you may change your <a href="https://document360.com/email-preference/?contactid={{{{ people.ap2_custom.contactidsystem-pipedrive }}}}" style="color:#7300d6;text-decoration:underline;">email preference</a> or <a href="{{{{ urls.unsubscribe }}}}" style="color:#7300d6;text-decoration:underline;">unsubscribe</a> at any time.</p>
</td></tr>
</table>

</td></tr>
</table>
</body>
</html>
"""


def email_simple(c, preview=False):
    """Short, plain product-update email (existing customers)."""
    lock = furl(os.path.join(BRAND, "document360-lotus-lockup.png")) if preview else f"{SITE}/assets/brand/document360-lotus-lockup.png"
    cta = lambda pos: f"{WAITLIST}?utm_source=email&amp;utm_medium=newsletter&amp;utm_campaign=lotus-waitlist&amp;utm_content={c['utm']}_{pos}"
    greet = "Hi Alex," if preview else '{% if people.first-name != "None" %}Hi {{ people.first-name }},{% else %}Hi There,{% endif %}'
    P = f'margin:0 0 16px 0;{F}font-size:16px;line-height:1.65;color:#3d3d48;'
    intro = "".join(f'<p style="{P}">{s}</p>' for s in c["intro"])
    outro = "".join(f'<p style="{P}">{s}</p>' for s in c["outro"])
    rows = ""
    for i, (m, a, b) in enumerate(c["table"]):
        bb = "" if i == len(c["table"]) - 1 else "border-bottom:1px solid #eeeaf5;"
        rows += (f'<tr><td class="compare-td" style="padding:12px 14px;{F}font-size:14px;line-height:1.45;color:#0d0d12;font-weight:700;{bb}">{esc(m)}</td>'
                 f'<td class="compare-td" style="padding:12px 14px;{F}font-size:14px;line-height:1.45;color:#6b6b76;{bb}">{esc(a)}</td>'
                 f'<td class="compare-td" style="padding:12px 14px;{F}font-size:14px;line-height:1.45;color:#6b00c9;font-weight:700;{bb}background-color:#fbf8ff;">{esc(b)}</td></tr>')
    th = f'padding:12px 14px;{F}font-size:13px;font-weight:600;color:#ffffff;letter-spacing:0.3px;'
    return f"""<!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>{esc(c['subject'])}</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch><o:AllowPNG/></o:OfficeDocumentSettings></xml><![endif]-->
<!--[if !mso]><!--><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet" type="text/css"><!--<![endif]-->
<style>
body,table,td,a{{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}}
table,td{{mso-table-lspace:0pt;mso-table-rspace:0pt}}
img{{-ms-interpolation-mode:bicubic;border:0;outline:none;text-decoration:none;height:auto;line-height:100%;display:block}}
table{{border-collapse:collapse!important}}
body{{margin:0!important;padding:0!important;width:100%!important;background-color:#f5f0ff}}
a[x-apple-data-detectors]{{color:inherit!important;text-decoration:none!important;font-size:inherit!important;font-family:inherit!important;font-weight:inherit!important;line-height:inherit!important}}
u+#body a{{color:inherit;text-decoration:none}}
@media only screen and (max-width:620px){{
 .container{{width:100%!important;max-width:100%!important}}
 .px-mob{{padding-left:20px!important;padding-right:20px!important}}
 .compare-th{{padding:10px 8px!important;font-size:11px!important}}
 .compare-td{{padding:10px 8px!important;font-size:12px!important}}
 .tagline{{display:none!important}}
}}
</style>
</head>
<body id="body" style="margin:0;padding:0;background-color:#f5f0ff;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f5f0ff;opacity:0;">{esc(c['preheader'])} &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f5f0ff;">
<tr><td align="center" style="padding:20px 12px 24px 12px;">

<!-- Header: Document360 Lotus lockup + tagline -->
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="620" class="container" style="width:620px;max-width:620px;">
<tr>
<td align="left" valign="middle" style="padding:6px 4px 16px 4px;"><a href="{cta('logo')}" target="_blank"><img src="{lock}" width="200" alt="Document360 Lotus" style="display:block;width:200px;max-width:200px;height:auto;border:0;"></a></td>
<td align="right" valign="middle" class="tagline" style="padding:6px 4px 16px 4px;{F}font-size:12.5px;font-weight:700;font-style:italic;color:#7300d6;">{esc(c['tagline'])}</td>
</tr>
</table>

<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="620" class="container" style="width:620px;max-width:620px;background-color:#ffffff;border-radius:20px;overflow:hidden;">
<tr><td style="height:6px;line-height:6px;font-size:0;background-color:#7300d6;background-image:linear-gradient(90deg,#530df0,#8b2cf5,#e0479e);">&nbsp;</td></tr>

<!-- Message -->
<tr><td class="px-mob" style="padding:34px 36px 4px 36px;">
<p style="margin:0 0 14px 0;{F}font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#7300d6;">{esc(c['eyebrow'])}</p>
<p style="margin:0 0 22px 0;{F}font-size:26px;line-height:1.25;font-weight:800;color:#0d0d12;letter-spacing:-0.4px;">{esc(c['headline'])}</p>
<p style="margin:0 0 16px 0;{F}font-size:16px;line-height:1.6;color:#0d0d12;font-weight:600;">{greet}</p>
{intro}
</td></tr>

<!-- What changes -->
<tr><td class="px-mob" style="padding:10px 36px 0 36px;">
<p style="margin:0 0 14px 0;{F}font-size:18px;line-height:1.3;font-weight:800;color:#0d0d12;">{esc(c['table_h'])}</p>
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #eeeaf5;border-radius:14px;border-collapse:separate;overflow:hidden;">
<tr>
<td class="compare-th" width="26%" style="background-color:#0d0d12;{th}">&nbsp;</td>
<td class="compare-th" width="35%" style="background-color:#0d0d12;{th}">{esc(c['col_a'])}</td>
<td class="compare-th" width="39%" style="background-color:#7300d6;background-image:linear-gradient(92deg,#7300d6,#c026d3);{th}">{esc(c['col_b'])}</td>
</tr>
{rows}
</table>
</td></tr>

<!-- Waitlist -->
<tr><td class="px-mob" style="padding:28px 36px 8px 36px;">
{outro}
<table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin:6px 0 18px 0;"><tr><td align="center" bgcolor="#7300d6" style="border-radius:999px;background-color:#7300d6;background-image:linear-gradient(100deg,#530df0,#8b2cf5 55%,#e0479e);">
<a href="{cta('button')}" target="_blank" style="display:inline-block;padding:0 28px;{F}font-size:16px;font-weight:700;line-height:48px;color:#ffffff;text-decoration:none;border-radius:999px;">{esc(c['cta_btn'])} &rarr;</a>
</td></tr></table>
<p style="margin:0 0 26px 0;{F}font-size:14px;line-height:1.6;color:#6b6b76;">{esc(c['cta_note'])}</p>
<p style="margin:0 0 30px 0;{F}font-size:16px;line-height:1.6;color:#3d3d48;">{c['signoff']}</p>
</td></tr>
</table>

<!-- Footer -->
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="620" class="container" style="width:620px;max-width:620px;">
<tr><td class="px-mob" align="center" style="padding:24px 32px 8px 32px;">
<p style="margin:0;{F}font-size:13px;line-height:1.6;color:#6b7180;text-align:center;">If you no longer wish to receive these emails you may change your <a href="https://document360.com/email-preference/?contactid={{{{ people.ap2_custom.contactidsystem-pipedrive }}}}" style="color:#7300d6;text-decoration:underline;">email preference</a> or <a href="{{{{ urls.unsubscribe }}}}" style="color:#7300d6;text-decoration:underline;">unsubscribe</a> at any time.</p>
</td></tr>
</table>

</td></tr>
</table>
</body>
</html>
"""


CUSTOMERS = dict(
    simple=True,
    file="lotus-newsletter-existing-customers.html", utm="customers",
    subject="Two-way GitHub sync is coming to Document360",
    preheader="Introducing Document360 Lotus. We are shortlisting a few customers for early access.",
    tagline="Docs as code. GitHub and Document360, synced both ways.",
    eyebrow="Product update for Document360 customers",
    headline="From one-way to two-way GitHub sync",
    intro=[
        "Until now, the Document360 GitHub extension has worked in one direction. Markdown from your repository is imported into Document360, but edits made in Document360 do not go back to GitHub.",
        "With <strong style=\"color:#0d0d12;\">Document360 Lotus</strong>, we are launching two-way sync. Developers keep committing in GitHub, your writers and product managers keep editing in Document360, and every change is synced in both directions.",
    ],
    table_h="What you can expect",
    col_a="GitHub extension today", col_b="With Document360 Lotus",
    table=[
        ("Sync direction", "GitHub to Document360 only", "Both ways, GitHub ⇄ Document360"),
        ("Edits made in Document360", "Stay in Document360", "Committed back to GitHub when published"),
        ("Same article changed in both places", "One change can overwrite the other", "Flagged, with both versions side by side"),
        ("Who needs GitHub access", "Anyone updating the source files", "Only developers; writers work in Document360"),
        ("Your existing projects", "Continue with one-way sync", "Stay as they are; Lotus is a new project type"),
    ],
    outro=[
        "As a Document360 customer, you have priority on the waitlist. We are already shortlisting a small group of customers for early access.",
        "If you are interested, join the waitlist and our team will get back to you.",
    ],
    cta_btn="Join the waitlist",
    cta_note="Your current projects and the one-way GitHub extension keep working as they do today.",
    signoff="Thanks,<br>The Document360 team",
)

LEADS = dict(
    file="lotus-newsletter-trial-demo-leads.html", utm="leads",
    subject="Docs as code: GitHub and Document360, synced both ways",
    preheader="Developers keep working in GitHub. Writers and product managers work in Document360. Every change stays aligned.",
    tagline="Docs as code. GitHub and Document360, synced both ways.",
    hero="hero-leads.png", hero_alt="Document360 Lotus. Docs as code: GitHub and Document360, synced both ways.",
    story=[
        "For many teams evaluating a knowledge base, documentation stored in GitHub is the deciding factor.",
        "Moving it means asking developers to leave the workflow they rely on. Keeping it there means writers and product managers depend on Git for even small updates. Either way, documentation slows down and accuracy suffers.",
    ],
    quote="Document360 Lotus removes that trade-off. Your documentation stays in GitHub, your whole team edits in Document360, and every change is synced both ways.",
    after=["<strong style=\"color:#0d0d12;\">Docs as code. GitHub and Document360, synced both ways.</strong> Document360 Lotus is now in Beta, and early access is opening to a limited group of teams."],
    table_h="Repository-only docs, versus docs synced with Document360",
    table_intro="The same Markdown in the same repository, with a far better workflow for the people who maintain it.",
    col_a="Repository-only docs", col_b="With Document360 Lotus",
    table=[
        ("Who can contribute", "Team members comfortable with Git", "Developers in GitHub; writers and PMs in Document360"),
        ("Review", "Pull requests only", "Pull requests, plus a full change list before publishing"),
        ("Publishing", "A separate build and deployment", "Merge & publish from Document360"),
        ("Concurrent edits", "Merge conflicts in raw Markdown", "Both versions side by side, resolved in the editor"),
        ("Reader experience", "A static documentation site", "A complete Document360 knowledge base"),
    ],
    product="product-leads.png", product_alt="A synced article in the Document360 Lotus editor",
    product_cap="Writers edit in Document360. Lotus commits each change to GitHub.",
    things_h="Docs as code, built for the whole team",
    things=[
        ("&#9889;", "Fast, guided setup", "Connect any GitHub repository and branch. If a <strong>d360.json</strong> file is needed, your coding agent generates it from a single prompt."),
        ("&#9997;&#65039;", "No Git required for writers", "Writers and product managers edit in Document360. Each publish is recorded in GitHub as a single reviewed commit."),
        ("&#128257;", "Pull requests, built in", "Work on a branch, open a pull request, then merge and publish without leaving Document360."),
    ],
    cta_eb="Early access is opening",
    cta_h="GitHub and Document360, synced both ways.",
    cta_p="Join the waitlist and we will notify you as soon as you can create your first Lotus project.",
    cta_btn="Join the waitlist",
    cta_note="Early access is limited.",
)


# ---------------------------------------------------------------- ads (1200 x 628)
# v8: one headline and one description per banner. No eyebrow, audience tag or CTA text in the image:
# the platform's own CTA button carries "Join the waitlist".
def ad(out, a):
    style = a["style"]
    dark = style in ("dark", "grad")
    lock = os.path.join(BRAND, "document360-lotus-lockup-white.png" if style == "grad" else
                        "document360-lotus-lockup-on-dark.png" if dark else "document360-lotus-lockup.png")
    if style == "dark":
        bg = ('background:#0d0d12', '<div class="glow" style="width:520px;height:520px;right:-80px;top:-120px;background:#7300d6;opacity:.7"></div>'
              '<div class="glow" style="width:360px;height:360px;right:260px;bottom:-200px;background:#f0469a;opacity:.4"></div>'
              '<div class="glow" style="width:300px;height:300px;left:-140px;top:-160px;background:#530df0;opacity:.35"></div><div class="dots"></div>')
    elif style == "light":
        bg = ('background:#fbf9ff', '<div class="glow" style="width:560px;height:560px;right:-120px;top:-160px;background:#e3ccff;opacity:.9"></div>'
              '<div class="glow" style="width:380px;height:380px;right:200px;bottom:-240px;background:#ffd0e8;opacity:.8"></div>')
    else:
        bg = ('background:linear-gradient(125deg,#3f0bd0 0%,#7a22ef 42%,#c93fc8 75%,#f0469a 100%)',
              '<div class="glow" style="width:520px;height:520px;right:-60px;top:-60px;background:#ffffff;opacity:.16"></div>'
              '<div class="dots" style="opacity:.8"></div>')
    ink = "#fff" if dark else "#0d0d12"
    sub = "#d7d3e4" if style == "dark" else "#f3e9ff" if style == "grad" else "#55525f"
    hl = html.escape(a["h"]).replace("|", "<br>")
    if "~" in hl:
        x, y = hl.split("~", 1)
        hl = f'{x}<span class="{"grad-t" if style == "dark" else "grad-t-l" if style == "light" else ""}">{y.replace("~", "")}</span>'
    shot_ = a.get("shot")
    if shot_:
        visual = (f'<div class="win" style="position:absolute;left:690px;top:118px;width:600px;transform:perspective(1600px) rotateY(-14deg) rotateX(5deg);'
                  f'transform-origin:left center"><div class="bar"><i></i><i></i><i></i><b>Document360 &middot; Lotus</b></div>'
                  f'<img src="{furl(os.path.join(IMG, shot_))}"></div>')
    else:
        visual = (f'<div style="position:absolute;right:70px;top:70px;width:440px;height:440px;border-radius:50%;border:1px solid rgba(255,255,255,.22)"></div>'
                  f'<div style="position:absolute;right:20px;top:20px;width:540px;height:540px;border-radius:50%;border:1px solid rgba(255,255,255,.12)"></div>'
                  f'<img src="{furl(MASCOT)}" style="position:absolute;right:100px;top:80px;width:380px;filter:drop-shadow(0 40px 60px rgba(40,0,110,.55))">'
                  f'<div style="position:absolute;right:120px;top:476px">{sync_pill(True, 1.0)}</div>')
    page = f"""<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>{BASE_CSS}
.ad{{position:relative;width:1200px;height:628px;overflow:hidden;{bg[0]};color:{ink}}}
.l{{position:absolute;left:64px;top:56px;height:44px;z-index:5}}
.tx{{position:absolute;left:64px;top:110px;bottom:40px;width:{580 if shot_ else 600}px;z-index:5;display:flex;flex-direction:column;justify-content:center}}
h1{{margin:0;font-size:{a.get("size", 58)}px;line-height:1.06;letter-spacing:-2px;font-weight:700}}
p{{margin:26px 0 0;font-size:25px;line-height:1.42;color:{sub};max-width:540px}}
</style></head><body><div class="ad">{bg[1]}{visual}
<img class="l" src="{furl(lock)}">
<div class="tx"><h1>{hl}</h1><p>{html.escape(a["sub"])}</p></div>
</div></body></html>"""
    shot(page, out, 1200, 628, scale=1, name="ad-" + os.path.basename(out)[:-4])


# Existing Document360 customers (many on the one-way GitHub extension). No audience tag in the image.
ADS_C = [
    dict(id="c1", style="dark", h="GitHub and your|knowledge base,|~synced both ways", shot="gitsync_c.jpg",
         sub="Edits made in Document360 now commit back to your repository, so both always match."),
    dict(id="c2", style="grad", h="Docs as code,|now in Document360",
         sub="Keep documentation in GitHub and publish it through the knowledge base your customers already use."),
    dict(id="c3", style="light", h="Edits in Document360,|~back in GitHub", shot="synced_c.jpg", size=54,
         sub="Publish in Document360 and the change lands in your repository as a commit."),
    dict(id="c4", style="dark", h="Developer commits,|~live in your docs", shot="syncing_c.jpg",
         sub="Every Markdown change pushed to GitHub updates the matching Document360 article."),
    dict(id="c5", style="grad", h="One source of truth|for every doc",
         sub="Your repository and your knowledge base stay identical, whichever side the change starts on."),
    dict(id="c6", style="light", h="No edit lost|~to a sync again", shot="conflicts_c.jpg",
         sub="When both sides change the same article, compare the versions side by side and choose what to keep."),
    dict(id="c7", style="dark", h="Your repo becomes|~your knowledge base", shot="connect_c.jpg",
         sub="Connect a GitHub repository and branch. Folders become categories and Markdown files become articles."),
    dict(id="c8", style="light", h="Your coding agent|~sets up the sync", shot="agent_c.jpg",
         sub="One prompt in Claude Code, Cursor or Codex creates the d360.json file that connects your repository."),
    dict(id="c9", style="grad", h="Stop copying docs|between tools",
         sub="Two-way sync removes the manual work of keeping GitHub and Document360 aligned."),
    dict(id="c10", style="dark", h="Docs that ship|~with every release", shot="step1_c.jpg",
         sub="Documentation changes move with your code, in GitHub and in your Document360 knowledge base."),
]
# New leads (trial and demo leads, prospects). No audience tag in the image.
ADS_L = [
    dict(id="l1", style="grad", h="Docs as code, with a|knowledge base built in", size=54,
         sub="Write Markdown in GitHub and publish it as a searchable Document360 knowledge base, synced both ways."),
    dict(id="l2", style="dark", h="GitHub and your|knowledge base,|~two-way synced", shot="gitsync_c.jpg",
         sub="Developers commit in GitHub, writers edit in Document360, and both always match."),
    dict(id="l3", style="light", h="Anyone can edit docs|~that live in GitHub", shot="synced_c.jpg",
         sub="Writers and product managers update docs in Document360, with no Git or GitHub account needed."),
    dict(id="l4", style="dark", h="Turn your Markdown|~repo into a|~knowledge base", shot="connect_c.jpg",
         sub="Connect a GitHub repository and its folders and files become categories and articles."),
    dict(id="l5", style="grad", h="Keep docs in GitHub.|Give customers a|help center.", size=54,
         sub="Your Markdown stays in your repository while customers get a fast, searchable knowledge base."),
    dict(id="l6", style="light", h="Docs that keep pace|~with every release", shot="syncing_c.jpg",
         sub="Changes made in code or in the editor sync both ways, so documentation never falls behind."),
    dict(id="l7", style="dark", h="Every doc change,|~credited and|~on record", shot="audit_c.jpg",
         sub="Edits from GitHub and Document360 are tracked in one audit log, so you always know who changed what."),
    dict(id="l8", style="light", h="Edit in parallel,|~overwrite nothing", shot="conflicts_c.jpg",
         sub="If GitHub and Document360 change the same article, you see both versions and choose what to keep."),
    dict(id="l9", style="dark", h="Docs as code, set up|~by your coding agent", shot="agent_c.jpg",
         sub="Claude Code, Cursor or Codex writes the d360.json config from one prompt, then sync starts."),
    dict(id="l10", style="grad", h="One source of truth|for engineering|and docs",
         sub="Your GitHub repository and your knowledge base stay identical, synced both ways."),
]


def main():
    if "ads" in sys.argv[1:]:
        return build_ads()
    if "email" in sys.argv[1:]:
        return build_emails()
    print("lockups", [lockup(v) for v in ("light", "dark", "white")])
    hero_banner(os.path.join(NLIMG, "hero-customers.png"), "Document360 Lotus \u00b7 Early access for customers",
                "Docs as code.", "GitHub and Document360,|synced both ways.", "Developers commit in GitHub. Writers edit in Document360. One source of truth.")
    hero_banner(os.path.join(NLIMG, "hero-leads.png"), "New from Document360 \u00b7 Beta",
                "Docs as code.", "GitHub and Document360,|synced both ways.", "Keep documentation in GitHub, with a knowledge base your whole team can edit.")
    product_shot(os.path.join(NLIMG, "product-customers.png"), "conflicts.jpg", "Resolved side by side")
    product_shot(os.path.join(NLIMG, "product-leads.png"), "synced.jpg", "Synced to GitHub")
    build_emails()
    build_ads()
    print("done")


def build_emails():
    for c in (CUSTOMERS, LEADS):
        render = email_simple if c.get("simple") else email
        with open(os.path.join(NLDIR, c["file"]), "w", encoding="utf-8", newline="\n") as fh:
            fh.write(render(c))
        key = "nlcust" if c is CUSTOMERS else "nlleads"
        png = os.path.join(WORK, key + ".png")
        shot(render(c, preview=True), png, 680, 4200, scale=1, name="email-" + key)
        crop_bottom(png, (245, 240, 255), margin=8)
        to_jpg(png, os.path.join(IMG, key + ".jpg"), quality=84)
        to_jpg(png, os.path.join(IMG, key + "_thumb.jpg"), top_crop=(680, 720), quality=84)
    print("emails done")


def build_ads():
    for group, items in (("customers", ADS_C), ("leads", ADS_L)):
        for a in items:
            out = os.path.join(ADS, group, f"lotus-ad-{a['id']}.png")
            ad(out, a)
            to_jpg(out, os.path.join(IMG, "ad" + a["id"] + ".jpg"), quality=86)
    print("done")


if __name__ == "__main__":
    main()
