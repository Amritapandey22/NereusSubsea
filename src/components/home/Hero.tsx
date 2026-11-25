import { GLOBAL, HERO_DESIGNS } from "@/scripts/data/hero-hubs.js";

// HERO: an intro film plays once, then an overview film loops. In the "tour" design the intro flies to each hub and
// waits there until its pin has been opened (push-in + card; "Next" or × carries on). In the "classic" design the
// overview carries a pin per hub, and opening one pushes in onto a close-up picture (scripts/hero-ports.js). The
// films, pins and close-up share one 16:9 box (.hero__film) that covers the hero, so pins are placed in percentages.
// design: which pair of films the hero plays ("tour" on the homepage, "classic" on /abc; data/hero-hubs.js).
export default function Hero({ design = "tour" }: { design?: keyof typeof HERO_DESIGNS }) {
  const { intro, introPoster, loop, poster, hubs } = HERO_DESIGNS[design];
  return (
    <section className="hero hero--film" id="top" aria-labelledby="heroTitle" data-design={design}>
      <h1 className="sr-only" id="heroTitle">
        Nereus Subsea — underwater ship maintenance with diver teams in the UAE, Singapore and Greece
      </h1>
      <div className="hero__media">
        <div className="hero__frame">
          <div className="hero__stage" id="heroStage">
            <div className="hero__film">
              {/* Scene: pushes in onto the hub being opened */}
              <div className="hero__scene" id="heroScene">
                <img
                  className="hero__poster"
                  id="heroPoster"
                  src={introPoster}
                  data-overview={poster}
                  alt=""
                  aria-hidden="true"
                  width="1280"
                  height="720"
                  fetchPriority="high"
                  decoding="async"
                />
                <video
                  className="hero__video"
                  id="heroVideo"
                  aria-hidden="true"
                  muted
                  playsInline
                  preload="none"
                  data-src={intro}
                />
                {/* The overview on loop; shown on the frame the intro ends on */}
                <video
                  className="hero__video hero__loop"
                  id="heroLoop"
                  aria-hidden="true"
                  muted
                  playsInline
                  loop
                  preload="none"
                  data-src={loop}
                />
                {hubs.map((hub) => (
                  <button
                    key={hub.id}
                    className={`tour-pin${hub.focus[0] > 0.6 ? " is-flip" : ""}`}
                    type="button"
                    style={{ left: `${hub.focus[0] * 100}%`, top: `${hub.focus[1] * 100}%` }}
                    aria-controls="heroCard"
                    aria-expanded="false"
                    aria-label={`Explore ${hub.title}`}
                    hidden
                  >
                    <span className="tour-pin__dot" aria-hidden="true" />{" "}
                    <span className="tour-pin__label">
                      Explore {hub.label}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                ))}
                {/* Close-up of the opened hub: laid over the hub inside the scene, so the push-in lands on it */}
                <img className="hero__zoom" id="heroZoom" alt="" decoding="async" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Caption over the looping overview (shown once it is on screen; away while a hub is open) */}
      <div className="hero__caption">
        <p className="hero__caption-title">{GLOBAL.title}</p>
        <p className="hero__caption-line">
          {GLOBAL.line.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
        <a className="btn btn--small" href={GLOBAL.cta.href}>
          {GLOBAL.cta.label} <span aria-hidden="true">→</span>
        </a>
      </div>
      {/* Hub card: filled from hero-ports.js when a hub is opened */}
      <aside className="spot-card" id="heroCard" tabIndex={-1} aria-labelledby="heroCardTitle">
        <button className="spot-card__close" type="button" aria-label="Close and zoom back out">
          ×
        </button>
        <p className="eyebrow spot-card__eyebrow" />
        <h2 className="spot-card__title" id="heroCardTitle" />
        <p className="spot-card__text" />
        <ul className="spot-card__services" aria-label="Services" />
        <a className="btn btn--small spot-card__cta" hidden />
        <div className="spot-card__actions">
          {/* Tour: the film waits on the hub, so the card offers the way on */}
          {design === "tour" && (
            <button className="btn spot-card__next" type="button">
              <span className="spot-card__next-label">Next</span>
              <span aria-hidden="true">→</span>
            </button>
          )}
          <a className="spot-card__link" href="#ports">
            Ports map
          </a>
        </div>
      </aside>
      <div className="hero__floor" aria-hidden="true" />
      {/* Plunge: a wave-edged waterline rises over the footage on scroll, ending in the About section's water colour */}
      <div className="hero__plunge" aria-hidden="true">
        <svg className="hero__surface" viewBox="0 0 2880 90" preserveAspectRatio="none">
          <path
            className="hero__surface-back"
            d="M0 50 C240 20 480 20 720 50 S1200 80 1440 50 S1920 20 2160 50 S2640 80 2880 50"
          />
          <path
            className="hero__surface-front"
            d="M0 60 C360 36 360 36 720 60 S1080 84 1440 60 S1800 36 2160 60 S2520 84 2880 60 V90 H0Z"
          />
        </svg>
        <div className="hero__water">
          <div className="hero__bubbles">
            <i style={{ "--x": "8%", "--s": "5px", "--d": "0s", "--t": "7s" }} />
            <i style={{ "--x": "19%", "--s": "9px", "--d": "2.4s", "--t": "9s" }} />
            <i style={{ "--x": "33%", "--s": "4px", "--d": "4.1s", "--t": "6s" }} />
            <i style={{ "--x": "47%", "--s": "7px", "--d": "1.1s", "--t": "8s" }} />
            <i style={{ "--x": "58%", "--s": "11px", "--d": "3.3s", "--t": "10s" }} />
            <i style={{ "--x": "71%", "--s": "5px", "--d": "0.4s", "--t": "7s" }} />
            <i style={{ "--x": "84%", "--s": "8px", "--d": "2.9s", "--t": "9s" }} />
            <i style={{ "--x": "93%", "--s": "4px", "--d": "5.2s", "--t": "6s" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
