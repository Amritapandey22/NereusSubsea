#!/usr/bin/env python3
"""Imports the articles of the live WordPress blog (nereussubsea.com/blog) into this site.

  python3 tools/blog/import.py            # fetch posts, download images, write src/content/blog/posts.json

Each article's HTML is reduced to plain content tags (no classes, styles or scripts), its links to the old site are
pointed at this site's pages, and its images are saved under public/assets/blog/ (cover: posts/<slug>.jpg, 1400 px
wide at most; images inside the text: inline/). Re-run it to pick up new articles; existing images are kept.
"""
import html, json, os, re, subprocess, sys, urllib.parse, urllib.request
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
API = "https://www.nereussubsea.com/blog/wp-json/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term&page="
MEDIA = os.path.join(ROOT, "public/assets/blog")
OUT = os.path.join(ROOT, "src/content/blog/posts.json")
UA = {"User-Agent": "Mozilla/5.0 (blog import)"}

# Pages of this site; old-site paths without a page of their own go to the closest service page.
ROUTES = {
    "careers", "company-policy", "contact-us", "our-purpose", "rov-hull-inspection-services", "ship-agency-services",
    "underwater-hull-cleaning", "underwater-inspection", "underwater-maintenance", "underwater-services-uae",
    "underwater-ship-repair", "underwater-survey",
}
ALIASES = {
    "hullcleaning.php": "underwater-hull-cleaning",
    "cofferdams.php": "underwater-ship-repair", "underwater-cofferdams": "underwater-ship-repair",
    "plugging-blanking.php": "underwater-ship-repair", "plugging-blanking": "underwater-ship-repair",
    "repairnew.php": "underwater-ship-repair", "rudder-repair": "underwater-ship-repair",
    "underwater-repair.php": "underwater-ship-repair", "salvage-recovery": "underwater-ship-repair",
    "cctv-inspection": "underwater-inspection", "underwater-inspection.php": "underwater-inspection",
    "propeller-polishing": "underwater-maintenance", "underwater-maintenance.php": "underwater-maintenance",
}
KEEP = {"p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "em", "a", "br", "blockquote", "cite", "table", "thead",
        "tbody", "tr", "td", "th", "figure", "figcaption", "img", "sup"}
RENAME = {"h1": "h2", "h5": "h4", "h6": "h4", "b": "strong", "i": "em"}
VOID = {"br", "img"}
# Category names as shown here (the blog's own have a few typos).
CATEGORIES = {"Underater ship pugging-blanking": "Plugging & Blanking", "Rov Services": "ROV Services"}


def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()


def save_image(url, rel, width):
    """Downloads url to public/assets/blog/<rel>.jpg (resized), returns (site path, w, h) or None."""
    dest = os.path.join(MEDIA, rel + ".jpg")
    if not os.path.exists(dest):
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        tmp = dest + ".src"
        try:
            parts = urllib.parse.urlsplit(html.unescape(url))
            open(tmp, "wb").write(fetch(urllib.parse.urlunsplit(parts._replace(path=urllib.parse.quote(parts.path)))))
            subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "80", "-Z", str(width), tmp, "--out", dest],
                           check=True, capture_output=True)
        except Exception as e:  # a missing image must not stop the import
            print("  image failed:", url, e, file=sys.stderr)
            return None
        finally:
            if os.path.exists(tmp):
                os.remove(tmp)
        # sips -Z also enlarges small images: fine for covers, they are all larger than this anyway.
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", dest], capture_output=True, text=True).stdout
    w, h = (int(n) for n in re.findall(r": (\d+)", out))
    return "/assets/blog/" + rel + ".jpg", w, h


def thumb(slug):
    """A 640 px copy of the cover for cards."""
    src, dest = os.path.join(MEDIA, f"posts/{slug}.jpg"), os.path.join(MEDIA, f"thumbs/{slug}.jpg")
    if not os.path.exists(dest):
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        subprocess.run(["sips", "-s", "formatOptions", "74", "-Z", "640", src, "--out", dest], check=True, capture_output=True)
    return f"/assets/blog/thumbs/{slug}.jpg"


def link(href, slugs):
    """Old-site URLs → this site's paths. Returns (href, external)."""
    m = re.match(r"https?://(?:www\.)?nereussubsea\.com/?([^?#]*)", href)
    if not m:
        return href, True
    path = m.group(1).strip("/")
    if path.startswith("blog/"):
        slug = path[5:]
        return ("/blog/" + slug if slug in slugs else "/blog"), False
    key = path.lower()
    if key in ROUTES:
        return "/" + key, False
    return "/" + ALIASES.get(key, ""), False


class Cleaner(HTMLParser):
    def __init__(self, slug, slugs):
        super().__init__(convert_charrefs=True)
        self.slug, self.slugs, self.out, self.images = slug, slugs, [], 0

    def handle_starttag(self, tag, attrs):
        tag = RENAME.get(tag, tag)
        if tag not in KEEP:
            return
        a = dict(attrs)
        if tag == "a":
            href, external = link(a.get("href", ""), self.slugs)
            extra = ' target="_blank" rel="noopener"' if external else ""
            self.out.append(f'<a href="{html.escape(href)}"{extra}>')
        elif tag == "img":
            self.images += 1
            saved = save_image(a.get("src", ""), f"inline/{self.slug}-{self.images}", 1100)
            if saved:
                src, w, h = saved
                self.out.append(f'<img src="{src}" alt="{html.escape(a.get("alt") or "")}" width="{w}" height="{h}" loading="lazy" decoding="async">')
        elif tag == "br":
            self.out.append("<br>")
        else:
            self.out.append(f"<{tag}>")

    def handle_endtag(self, tag):
        tag = RENAME.get(tag, tag)
        if tag in KEEP and tag not in VOID:
            self.out.append(f"</{tag}>")

    def handle_data(self, data):
        self.out.append(html.escape(data, quote=False))


def clean(content, slug, slugs):
    c = Cleaner(slug, slugs)
    c.feed(content)
    out = "".join(c.out)
    out = re.sub(r"<(p|h2|h3|h4|li|strong|em)>(\s|&nbsp;|\xa0|<br>)*</\1>", "", out)  # empty leftovers
    out = re.sub(r"<(h[234])>\s*<strong>(.*?)</strong>\s*</\1>", r"<\1>\2</\1>", out, flags=re.S)  # headings are bold already
    return re.sub(r"\n{2,}", "\n", out).strip()


def text(fragment):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", fragment))).strip()


def main():
    raw, page = [], 1
    while True:
        batch = json.loads(fetch(API + str(page)))
        raw += batch
        if len(batch) < 100:
            break
        page += 1
    slugs = {p["slug"] for p in raw}
    posts = []
    for p in raw:
        slug = p["slug"]
        emb = p.get("_embedded", {})
        cover = (emb.get("wp:featuredmedia") or [{}])[0]
        saved = save_image(cover["source_url"], f"posts/{slug}", 1400) if cover.get("source_url") else None
        cats = [html.unescape(t["name"]) for g in emb.get("wp:term", []) for t in g if t.get("taxonomy") == "category"]
        cats = [CATEGORIES.get(c, c) for c in cats]
        body = clean(p["content"]["rendered"], slug, slugs)
        first = re.search(r"<p>(.*?)</p>", body, re.S)  # the opening paragraph, not a heading above it
        excerpt = text(first.group(1)) if first else text(p["excerpt"]["rendered"])
        if len(excerpt) > 190:
            excerpt = excerpt[:190].rsplit(" ", 1)[0].rstrip(",;:.") + "…"
        posts.append({
            "slug": slug,
            "title": text(p["title"]["rendered"]),
            "date": p["date"][:10],
            "categories": cats,
            "excerpt": excerpt,
            "image": saved and {"src": saved[0], "thumb": thumb(slug), "width": saved[1], "height": saved[2],
                                "alt": text(cover.get("alt_text") or "")},
            "minutes": max(1, round(len(text(body).split()) / 220)),
            "html": body,
        })
        print(slug)
    posts.sort(key=lambda p: p["date"], reverse=True)
    json.dump(posts, open(OUT, "w"), ensure_ascii=False, indent=1)
    print(len(posts), "posts →", os.path.relpath(OUT, ROOT))


main()
