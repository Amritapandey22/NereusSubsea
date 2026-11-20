import type { ReactNode } from "react";
import Bubbles from "@/components/inner/Bubbles";
import InnerHero from "@/components/inner/InnerHero";
import { JOBS_EMAIL, VACANCY_GROUPS } from "@/content/vacancies";

// CAREERS: hero over a slowly zooming dive photo with rising bubbles, a band of role names drifting with the scroll,
// the intro with highlights that count up, "Why Us?" beside a photo pair with how to apply, current vacancies in
// three groups (from content/vacancies.ts) whose icons draw in, and a closing banner. Wording is the client's, from
// nereussubsea.com/careers; the highlights restate facts given elsewhere on the site. Motion: service.js + inner.css.
export function CareersHero() {
  return (
    <InnerHero
      title="Work With Nereus Subsea"
      short
      backdrop={
        <>
          <img
            className="careers-hero__photo"
            src="/assets/shared/photos/hull-cleaning-diver.jpg"
            alt=""
            width="1280"
            height="720"
            decoding="async"
          />
          <Bubbles />
        </>
      }
    >
      <p className="inner-hero__sub">Career opportunities onboard and in the office</p>
      <div className="inner-hero__actions">
        <a className="btn" href="#vacancies">
          Current Vacancies
        </a>
      </div>
    </InnerHero>
  );
}

const ROLES = ["Diver Jobs", "Technical Jobs", "Office Jobs", "Grow With Us"];

// A band of role names between the hero and the intro: two rows drift in opposite directions and speed along with
// the scroll. Decorative; the same words are headings further down.
export function CareersMarquee() {
  const run = (key: string) => (
    <span className="careers-marquee__run" key={key}>
      {ROLES.map((role) => (
        <span key={role}>
          {role}
          <i />
        </span>
      ))}
    </span>
  );
  return (
    <div className="careers-marquee" aria-hidden="true">
      {["", "careers-marquee__row--rev"].map((mod) => (
        <div key={mod || "fwd"} className={`careers-marquee__row ${mod}`.trim()}>
          <div className="careers-marquee__track">{[run("a"), run("b")]}</div>
        </div>
      ))}
    </div>
  );
}

// Facts already stated on the site (Why Us, the offices, the core values, the 24/7 line); numbers count up.
const HIGHLIGHTS = [
  { value: "SME500", label: "Award-winning marine services company" },
  { value: "3", count: 3, label: "Offices: Singapore, Greece and the UAE" },
  { value: "5", count: 5, label: "Core values behind everything we do" },
  { value: "24/7", label: "Operations, wherever our clients' vessels are" },
];

export function CareersIntro() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--why" aria-label="Working at Nereus Subsea">
      <div className="wrap">
        <div className="svc-narrow">
          <p className="rm__lead">
            If you love challenges and want to work in a high-octane environment that offers exposure to international
            standards of work culture, Nereus is the place for you. Interested applicants will have the chance to work
            with passionate colleagues and with secure workplace environment. We always welcome an intelligent and
            ambitious seafarer to join our highly motivated team and help accelerate our pace of innovation. At Nereus,
            Career opportunities exist for both onboard and office employees based on your CVs/other credentials. We
            provide the opportunity to grow with us as a team, and offer equal opportunities, sans discrimination of any
            kind.
          </p>
        </div>
        <ul className="careers-stats" data-stagger="">
          {HIGHLIGHTS.map(({ value, count, label }) => (
            <li key={label} className="careers-stat">
              <strong {...(count ? { "data-count": count } : {})}>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--methods" aria-labelledby="whyUsTitle">
      <div className="wrap svc-split svc-split--flip">
        <div className="svc-split__text">
          <h2 id="whyUsTitle" data-split="">
            Why Us?
          </h2>
          <div className="inner-copy">
            <p>
              Nereus Subsea is an SME500 award-winning and fast-paced marine services company. Headquartered in
              Singapore, Nereus provides underwater services spanning Dubai, Singapore, and many other ports of Asia and
              Middle East.
            </p>
            <p>
              Nereus Subsea with its extensive experience in all aspects of underwater solutions is able to deliver
              unrivalled and absolutely cost-effective maintenance and repair services to all vessels. Underpinning all
              that we do are, our five core values. We are prepared to double down on our commitment which is “Your
              Performance is our Business”.
            </p>
          </div>
          <div className="svc-method apply">
            <p>
              To apply for one of our exciting career opportunities, please email your resumes to{" "}
              <a href={`mailto:${JOBS_EMAIL}`}>{JOBS_EMAIL}</a>
            </p>
            <p>Please mention the "Job code" as the Email "Subject Line"</p>
          </div>
        </div>
        {/* Photo pair: the main photo arrives with the tide; a smaller one floats over its corner. */}
        <div className="careers-collage">
          <figure className="svc-figure" data-tide="">
            <img
              src="/assets/shared/photos/hull-work-900.webp"
              srcSet="/assets/shared/photos/hull-work-900.webp 900w, /assets/shared/photos/hull-work-1600.webp 1600w"
              sizes="(max-width: 900px) 100vw, 50vw"
              alt="Nereus Subsea divers at work on a vessel's hull"
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
              data-parallax="6"
            />
          </figure>
          <figure className="careers-collage__inset" data-tide="">
            <img
              src="/assets/careers/divers-rov.jpg"
              alt="Diver guiding a remotely operated vehicle underwater"
              width="496"
              height="744"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

// Line icons for the vacancy groups; their strokes draw in when the card scrolls into view (inner.css, .is-in).
const GROUP_ICONS: Record<string, ReactNode> = {
  technical: (
    <svg viewBox="0 0 48 48">
      <path
        pathLength="1"
        d="M31 7 A9 9 0 0 0 21 19 L8 32 A4.2 4.2 0 0 0 16 40 L29 27 A9 9 0 0 0 41 17 L35 23 L29 21 L27 15 Z"
      />
    </svg>
  ),
  office: (
    <svg viewBox="0 0 48 48">
      <path pathLength="1" d="M8 16 H40 V40 H8 Z" />
      <path pathLength="1" d="M18 16 V10 H30 V16 M8 26 H40 M22 26 V30 H26 V26" />
    </svg>
  ),
  diver: (
    <svg viewBox="0 0 48 48">
      <circle pathLength="1" cx="24" cy="22" r="14" />
      <circle pathLength="1" cx="24" cy="22" r="7" />
      <path pathLength="1" d="M12 38 H36 M17 36 L15 42 M31 36 L33 42 M38 14 C42 10 42 4 38 2" />
    </svg>
  ),
};

export function Vacancies() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--pro" id="vacancies" aria-labelledby="vacanciesTitle">
      <div className="wrap">
        <h2 id="vacanciesTitle" data-split="">
          Current Vacancies
        </h2>
        <div className="vacancy-groups" data-stagger="">
          {VACANCY_GROUPS.map(({ id, title, vacancies }) => (
            <article key={id} className="svc-method vacancy-group" aria-labelledby={`${id}Jobs`}>
              <span className="vacancy-group__icon" data-reveal="" aria-hidden="true">
                {GROUP_ICONS[id]}
              </span>
              <h3 id={`${id}Jobs`}>{title}</h3>
              {vacancies.length ? (
                <ul className="vacancy-list">
                  {vacancies.map(({ code, title: role, location, type, summary }) => (
                    <li key={code} className="vacancy">
                      <span className="vacancy__code">Job code: {code}</span>
                      <h4>{role}</h4>
                      <p className="vacancy__meta">{[location, type].filter(Boolean).join(" · ")}</p>
                      {summary && <p>{summary}</p>}
                      <a className="btn btn--small" href={`mailto:${JOBS_EMAIL}?subject=${encodeURIComponent(code)}`}>
                        Apply
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="vacancy-empty">No open positions at the moment.</p>
              )}
            </article>
          ))}
        </div>
        <div className="svc-method apply apply--wide">
          <p>
            <strong>Application Process:</strong> Interested candidates are encouraged to submit their resume and a
            cover letter outlining their qualifications and experience relevant to the position at M/S Nereus Subsea
            Services. Preference will be given to Singapore Citizens &amp; PRs. We look forward to reviewing your
            application and discussing how you can contribute to our team's success.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CareersBanner() {
  return (
    <section data-dive="" className="svc-cta" aria-labelledby="ctaTitle">
      <div className="wrap">
        <div className="svc-cta__panel">
          <Bubbles />
          <h2 id="ctaTitle">Can't find what you are looking for?</h2>
          <a className="btn svc-cta__only" href="/contact-us">
            Connect Us
          </a>
        </div>
      </div>
    </section>
  );
}
