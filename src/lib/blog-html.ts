// Turns a WordPress article's HTML into the plain content this site renders (components/blog/Article): only content
// tags survive, with no classes, styles or scripts; links to the old site point at this site's pages. The same rules
// as tools/blog/import.py, which writes the bundled snapshot.

/** Pages of this site that the old site's links can point at directly. */
const ROUTES = new Set([
  "careers",
  "company-policy",
  "contact-us",
  "our-purpose",
  "rov-hull-inspection-services",
  "ship-agency-services",
  "underwater-hull-cleaning",
  "underwater-inspection",
  "underwater-maintenance",
  "underwater-services-uae",
  "underwater-ship-repair",
  "underwater-survey",
]);

/** Old-site pages without a page of their own here go to the closest service page. */
const ALIASES: Record<string, string> = {
  "hullcleaning.php": "underwater-hull-cleaning",
  "cofferdams.php": "underwater-ship-repair",
  "underwater-cofferdams": "underwater-ship-repair",
  "plugging-blanking.php": "underwater-ship-repair",
  "plugging-blanking": "underwater-ship-repair",
  "repairnew.php": "underwater-ship-repair",
  "rudder-repair": "underwater-ship-repair",
  "underwater-repair.php": "underwater-ship-repair",
  "salvage-recovery": "underwater-ship-repair",
  "cctv-inspection": "underwater-inspection",
  "underwater-inspection.php": "underwater-inspection",
  "propeller-polishing": "underwater-maintenance",
  "underwater-maintenance.php": "underwater-maintenance",
};

const KEEP = new Set([
  "p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "em", "a", "br", "blockquote", "cite", "table", "thead", "tbody",
  "tr", "td", "th", "figure", "figcaption", "img", "sup",
]);
const RENAME: Record<string, string> = { h1: "h2", h5: "h4", h6: "h4", b: "strong", i: "em" };

const NAMED: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—", lsquo: "‘",
  rsquo: "’", ldquo: "“", rdquo: "”",
};

/** HTML entities → characters (for text shown through React, which escapes it again). */
export const decodeEntities = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] !== "#") return NAMED[code.toLowerCase()] ?? whole;
    const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : whole;
  });

/** Markup → its text, on one line. */
export const textOf = (html: string) => decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const attr = (attrs: string, name: string) => {
  const m = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(attrs);
  return m ? (m[1] ?? m[2] ?? m[3] ?? "") : "";
};
const quote = (value: string) => decodeEntities(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Old-site URLs → this site's paths; anything else must be a web or mail link. */
function link(raw: string, slugs: Set<string>): { href: string; external: boolean } | null {
  const href = decodeEntities(raw).trim();
  const own = /^https?:\/\/(?:www\.)?nereussubsea\.com\/?([^?#]*)/i.exec(href);
  if (!own) return /^(https?:\/\/|mailto:|tel:)/i.test(href) ? { href, external: true } : null;
  const path = own[1].replace(/^\/+|\/+$/g, "");
  if (path.startsWith("blog/")) {
    const slug = path.slice(5);
    return { href: slugs.has(slug) ? `/blog/${slug}` : "/blog", external: false };
  }
  const key = path.toLowerCase();
  return { href: `/${ROUTES.has(key) ? key : (ALIASES[key] ?? "")}`, external: false };
}

/** slugs: every article's slug, so links between articles stay on this site. */
export function cleanArticle(source: string, slugs: Set<string>) {
  const html = source.replace(/<!--[\s\S]*?-->|<(script|style|iframe|noscript)\b[\s\S]*?<\/\1>/gi, "");
  let out = "";
  let last = 0;
  let openLinks = 0;
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g)) {
    out += html.slice(last, m.index).replace(/</g, "&lt;");
    last = m.index + m[0].length;
    const closing = m[1] === "/";
    const tag = RENAME[m[2].toLowerCase()] ?? m[2].toLowerCase();
    if (!KEEP.has(tag)) continue;
    if (closing) {
      if (tag === "br" || tag === "img") continue;
      if (tag === "a") {
        if (!openLinks) continue;
        openLinks -= 1;
      }
      out += `</${tag}>`;
    } else if (tag === "a") {
      const to = link(attr(m[3], "href"), slugs);
      if (!to) continue; // no usable target: keep the text, drop the link
      openLinks += 1;
      out += `<a href="${quote(to.href)}"${to.external ? ' target="_blank" rel="noopener"' : ""}>`;
    } else if (tag === "img") {
      const src = decodeEntities(attr(m[3], "src"));
      if (!/^https?:\/\//i.test(src)) continue;
      const [w, h] = [attr(m[3], "width"), attr(m[3], "height")].map((n) => (/^\d+$/.test(n) ? n : ""));
      const size = w && h ? ` width="${w}" height="${h}"` : "";
      out += `<img src="${quote(src)}" alt="${quote(attr(m[3], "alt"))}"${size} loading="lazy" decoding="async">`;
    } else out += `<${tag}>`;
  }
  out += html.slice(last).replace(/</g, "&lt;");
  return out
    .replace(/<(p|h2|h3|h4|li|strong|em)>(?:\s|&nbsp;|<br>)*<\/\1>/g, "") // empty leftovers
    .replace(/<(h[234])>\s*<strong>([\s\S]*?)<\/strong>\s*<\/\1>/g, "<$1>$2</$1>") // headings are bold already
    .replace(/\n{2,}/g, "\n")
    .trim();
}
