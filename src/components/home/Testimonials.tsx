import { TESTIMONIALS } from "@/content/testimonials";

const pad = (n: number) => String(n).padStart(2, "0");

// TESTIMONIALS (content/testimonials.ts): on desktop the section pins and scrolling moves the row through the first
// three; the arrows bring in the rest (motion.js). Narrower screens swipe the row, and the arrows step it too (site.js).
export default function Testimonials() {
  return (
    <section data-dive="" className="voices" id="testimonials" aria-labelledby="voicesTitle">
      <div className="voices__stage">
        <header className="voices__head wrap">
          <div>
            <h2 id="voicesTitle" data-split="">
              Trusted by the Maritime Industry.
            </h2>
            <p className="voices__intro">
              Our relationships with vessel owners, ship managers, and maritime professionals are built on service
              reliability, technical expertise, and a commitment to delivering successful underwater operations.
            </p>
          </div>
          <div className="voices__nav">
            <div className="voices__progress" aria-hidden="true">
              <p>
                <span id="voicesIndex">01</span> / {pad(TESTIMONIALS.length)}
              </p>
              <i>
                <b id="voicesBar" style={{ transform: `scaleX(${1 / TESTIMONIALS.length})` }} />
              </i>
            </div>
            <div className="voices__arrows">
              <button className="voices__arrow" type="button" data-voices-step="-1" aria-label="Previous testimonials">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button className="voices__arrow" type="button" data-voices-step="1" aria-label="More testimonials">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </header>
        <div className="voices__viewport">
          <ul className="voices__track" id="voicesTrack">
            {TESTIMONIALS.map(({ quote, client, vessel, location }) => (
              <li key={`${vessel}-${client ?? ""}`} className="quote">
                <blockquote>
                  <p>{quote}</p>
                  <footer>
                    <strong>{client ?? vessel}</strong>
                    <span>{[client && `Vessel: ${vessel}`, location].filter(Boolean).join(" · ") || "Vessel"}</span>
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
