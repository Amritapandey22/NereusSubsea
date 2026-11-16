// NAV: full-width bar above the hero (Menu · 24/7 Support). It tucks away while scrolling down and returns on scroll
// up. Menu opens a see-through drawer from the left over a light scrim, so the page stays visible behind (site.js).
type Props = {
  /** On the homepage the drawer links glide to sections on the page; elsewhere they lead back to the homepage. */
  home?: boolean;
  /** Where "Contact" goes: the footer on this page, or the homepage's footer when the page has none. */
  contactHref?: string;
};

// [homepage section id, label]. "Our Purpose" is its own page.
const SECTIONS = [
  ["top", "Home"],
  [null, "Our Purpose"],
  ["about", "About"],
  ["services", "Services"],
  ["certifications", "Certifications"],
  ["ports", "Ports"],
  ["testimonials", "Testimonials"],
  ["branches", "Branches"],
  ["insights", "Insights"],
  ["contact", "Contact"],
] as const;

export default function SiteNav({ home = false, contactHref = "#contact" }: Props) {
  const hrefFor = (id: (typeof SECTIONS)[number][0]) => {
    if (id === null) return "/our-purpose";
    if (id === "contact") return contactHref;
    if (home) return `#${id}`;
    return id === "top" ? "/" : `/#${id}`;
  };

  return (
    <>
      <header className="topbar" id="nav">
        <button
          className="topbar__menu"
          id="navMenu"
          type="button"
          aria-expanded="false"
          aria-controls="navPanel"
          aria-label="Open menu"
        >
          <span className="topbar__burger" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Menu</span>
        </button>
        <a className="topbar__cta" href={contactHref} data-enquire="">
          <span className="live-dot" />
          24/7 Support
        </a>
      </header>
      <div className="drawer" id="navPanel" inert>
        <div className="drawer__scrim" data-close-nav="" />
        <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer__head">
            <p className="drawer__group">A BCM Group Company</p>
            <button className="drawer__close" type="button" data-close-nav="" aria-label="Close menu">
              <span aria-hidden="true" />
            </button>
          </div>
          <nav className="drawer__links" aria-label="Primary">
            {SECTIONS.map(([id, label], i) => (
              <a key={label} href={hrefFor(id)} style={{ "--i": String(i) }}>
                <span className="drawer__num">{String(i + 1).padStart(2, "0")}</span>
                {label}
                <span className="drawer__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>
          <div className="drawer__foot">
            <a href="mailto:enquiry@nereussubsea.com">enquiry@nereussubsea.com</a>
            <a href="tel:+971507009806">UAE (+971) 507009806</a>
            <a href="tel:+6569707623">Singapore (+65) 69707623</a>
            <a href="tel:+302109652707">Greece (+30) 210 965 2707</a>
          </div>
        </aside>
      </div>
    </>
  );
}
