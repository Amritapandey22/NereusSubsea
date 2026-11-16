import Bubbles from "@/components/inner/Bubbles";
import InnerHero from "@/components/inner/InnerHero";
import { JOBS_EMAIL, VACANCY_GROUPS } from "@/content/vacancies";

// CAREERS: intro, "Why Us?" beside a photo with how to apply, current vacancies in three groups (from
// content/vacancies.ts), the application process and a closing banner. Wording is the client's, from
// nereussubsea.com/careers.
export function CareersHero() {
  return (
    <InnerHero title="Work With Nereus Subsea" crumbs={[{ label: "Careers" }]} short>
      <div className="inner-hero__actions">
        <a className="btn" href="#vacancies">
          Current Vacancies
        </a>
      </div>
    </InnerHero>
  );
}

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
        <figure className="svc-figure" data-tide="">
          <img
            src="/media/hull-cleaning/hull-work-900.webp"
            srcSet="/media/hull-cleaning/hull-work-900.webp 900w, /media/hull-cleaning/hull-work-1600.webp 1600w"
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="Nereus Subsea divers at work on a vessel's hull"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
            data-parallax="6"
          />
        </figure>
      </div>
    </section>
  );
}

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
