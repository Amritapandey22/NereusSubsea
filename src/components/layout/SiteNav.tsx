import { serviceAnchor, UNDERWATER_SERVICES } from "@/content/services";

// NAV: full-width bar above the hero (Menu · 24/7 Support). It tucks away while scrolling down and returns on scroll
// up. Menu opens a see-through drawer from the left over a light scrim, so the page stays visible behind (site.js).
type Props = {
  /** On the homepage the drawer links glide to sections on the page; elsewhere they lead back to the homepage. */
  home?: boolean;
};

// The four menu entries. Underwater Services also lists the services beneath it; each one scrolls to that service
// in the homepage Services section (its own page is linked from there).
type Entry = { label: string; href: string; services?: boolean };

export default function SiteNav({ home = false }: Props) {
  const ENTRIES: Entry[] = [
    { label: "Home", href: home ? "#top" : "/" },
    { label: "Underwater Services", href: home ? "#services" : "/#services", services: true },
    { label: "Ship Agency Services", href: "/ship-agency-services" },
    { label: "Contact", href: "/contact-us" },
  ];
  // Running index for the staggered fade-in, across entries and service links alike.
  let i = 0;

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
        {/* Opens the enquiry form; without JavaScript it goes to the footer's contact details. */}
        <a className="topbar__cta" href="#contact" data-enquire="">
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
            {ENTRIES.map(({ label, href, services }, n) => (
              <div key={label} className="drawer__entry">
                <a href={href} style={{ "--i": String(i++) }}>
                  <span className="drawer__num">{String(n + 1).padStart(2, "0")}</span>
                  {label}
                  <span className="drawer__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                {services && (
                  <ul className="drawer__sub" aria-label="Underwater services">
                    {UNDERWATER_SERVICES.map((s) => (
                      <li key={s.path}>
                        <a href={`${home ? "" : "/"}#${serviceAnchor(s)}`} style={{ "--i": String(i++) }}>
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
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
