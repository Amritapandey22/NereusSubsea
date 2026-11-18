import { POLICIES } from "@/components/company-policy/PolicySections";

// FOOTER: underwater scene (surface waves, footage, bubbles) under the brand line; content mirrors nereussubsea.com
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__scene">
        <div className="footer__media" aria-hidden="true">
          <img
            className="footer__poster"
            src="/media/hull-inspection.jpg"
            alt=""
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
          />
          <video
            className="footer__video"
            id="footerVideo"
            muted
            loop
            playsInline
            preload="none"
            data-src="/media/hull-inspection.mp4"
          />
          <div className="footer__rays" />
          <div className="footer__bubbles">
            <i style={{ "--x": "6%", "--s": "6px", "--d": "0s", "--t": "9s" }} />
            <i style={{ "--x": "14%", "--s": "10px", "--d": "3.2s", "--t": "12s" }} />
            <i style={{ "--x": "23%", "--s": "5px", "--d": "6s", "--t": "8s" }} />
            <i style={{ "--x": "31%", "--s": "8px", "--d": "1.4s", "--t": "11s" }} />
            <i style={{ "--x": "44%", "--s": "4px", "--d": "4.6s", "--t": "7s" }} />
            <i style={{ "--x": "52%", "--s": "12px", "--d": "2.2s", "--t": "13s" }} />
            <i style={{ "--x": "61%", "--s": "6px", "--d": "7.1s", "--t": "9s" }} />
            <i style={{ "--x": "70%", "--s": "9px", "--d": "0.6s", "--t": "10s" }} />
            <i style={{ "--x": "78%", "--s": "5px", "--d": "5.3s", "--t": "8s" }} />
            <i style={{ "--x": "86%", "--s": "11px", "--d": "3.8s", "--t": "12s" }} />
            <i style={{ "--x": "93%", "--s": "6px", "--d": "1.9s", "--t": "9s" }} />
          </div>
        </div>
        <svg className="footer__waves" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="footer__wave footer__wave--back"
            d="M0 52 C240 22 480 22 720 52 S1200 82 1440 52 S1920 22 2160 52 S2640 82 2880 52 V0 H0Z"
          />
          <path
            className="footer__wave footer__wave--mid"
            d="M0 40 C180 68 540 68 720 40 S1260 12 1440 40 S1980 68 2160 40 S2700 12 2880 40 V0 H0Z"
          />
          <path
            className="footer__wave footer__wave--front"
            d="M0 26 C360 50 360 50 720 26 S1080 2 1440 26 S1800 50 2160 26 S2520 2 2880 26 V0 H0Z"
          />
        </svg>
        <div className="wrap footer__hero">
          <p className="eyebrow">Nereus Subsea</p>
          <p className="footer__slogan">
            <span>Skip the Broker.</span>
            <em>Deal with the Doers.</em>
          </p>
          <p className="footer__sub">Direct Service. Direct Expertise.</p>
          <a className="btn" href="mailto:enquiry@nereussubsea.com?subject=Underwater%20maintenance%20enquiry">
            enquiry@nereussubsea.com
          </a>
        </div>
      </div>
      <div className="wrap footer__grid">
        <div className="footer__about">
          {/* On a white plate: the logo's navy base would disappear against the dark footer. */}
          <span className="footer__logo">
            <img src="/media/nereus-logo.webp" width="350" height="118" alt="Nereus Subsea" loading="lazy" />
          </span>
          <p className="footer__group">A BCM Group Company</p>
        </div>
        <nav className="footer__col" aria-labelledby="footLinks">
          <h3 id="footLinks">Quick Links</h3>
          <ul className="footer__links">
            <li>
              <a href="https://www.nereussubsea.com/our-story" target="_blank" rel="noopener">
                Company Overview
              </a>
            </li>
            <li>
              <a href="/company-policy">Company Policies</a>
            </li>
            <li>
              <a href="https://www.nereussubsea.com/brushes" target="_blank" rel="noopener">
                Equipment
              </a>
            </li>
            <li>
              <a href="/careers">Careers</a>
            </li>
            <li>
              <a href="/ship-agency-services">Ship Agency Services</a>
            </li>
            <li>
              <a href="/underwater-services-uae">UAE Port Services</a>
            </li>
            <li>
              <a href="/contact-us">Contact Us</a>
            </li>
            <li>
              <a href="https://www.nereussubsea.com/blog/" target="_blank" rel="noopener">
                Blog
              </a>
            </li>
            <li>
              <a href="https://www.nereussubsea.com/newsletter" target="_blank" rel="noopener">
                Newsletter
              </a>
            </li>
          </ul>
        </nav>
        <nav className="footer__col" aria-labelledby="footPolicies">
          <h3 id="footPolicies">Company Policies</h3>
          <ul className="footer__links">
            {POLICIES.map(({ id, title }) => (
              <li key={id}>
                <a href={`/company-policy#${id}`}>{title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__col">
          <h3>Email Us</h3>
          <a className="footer__email" href="mailto:enquiry@nereussubsea.com">
            enquiry@nereussubsea.com
          </a>
          <h3>Connect Us</h3>
          <ul className="footer__social">
            <li>
              <a href="https://sg.linkedin.com/company/nereus-subsea" target="_blank" rel="noopener">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/NereusSubsea" target="_blank" rel="noopener">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/channel/UC2x5OCeUImzJoG_v2relkOw" target="_blank" rel="noopener">
                YouTube
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/nereussubsea/" target="_blank" rel="noopener">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://x.com/nereussubsea" target="_blank" rel="noopener">
                X
              </a>
            </li>
            <li>
              <a href="https://in.pinterest.com/nereussubsea/" target="_blank" rel="noopener">
                Pinterest
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap" id="contact">
        <h3 className="footer__label">Contact Us</h3>
        <div className="footer__offices">
          <address className="footer__office">
            <p className="footer__office-head">
              <strong>UAE</strong>
            </p>
            <p>
              FTS building, Plot no 9/A, Office 103
              <br />
              Inside Port of Fujairah, PO Box 51159
              <br />
              Fujairah, United Arab Emirates
            </p>
            <p className="footer__tel">
              <span>Dubai</span>
              <a href="tel:+971507009806">(+971) 507009806</a>
              <span>Fujairah</span>
              <a href="tel:+971507009806">(+971) 507009806</a>
              <span />
              <a href="tel:+97196061366">(+971) 96061366</a>
            </p>
          </address>
          <address className="footer__office">
            <p className="footer__office-head">
              <strong>Greece</strong>
            </p>
            <p>
              Solomou 16, 16674 Glyfada
              <br />
              Athens, Greece
            </p>
            <p className="footer__tel">
              <span>Phone</span>
              <a href="tel:+302109652707">(+30) 210 965 2707</a>
              <span>Mobile</span>
              <a href="tel:+306940502298">(+30) 6940 502 298</a>
              <span>Email</span>
              <a href="mailto:enquiry@nereussubsea.com">enquiry@nereussubsea.com</a>
            </p>
          </address>
          <address className="footer__office">
            <p className="footer__office-head">
              <strong>Singapore</strong>
            </p>
            <p>
              7 Soon Lee Street, #03-15 Ispace
              <br />
              627608, Singapore
            </p>
            <p className="footer__tel">
              <span>Phone</span>
              <a href="tel:+6569707623">(+65) 69707623</a>
              <span />
              <a href="tel:+6582016990">(+65) 82016990</a>
            </p>
          </address>
        </div>
      </div>
      <div className="wrap footer__base">
        <p>
          Copyright © <span id="year">2026</span> NEREUS SUBSEA PTE. LTD. All Rights Reserved
        </p>
        <a className="footer__top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
