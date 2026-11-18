import type { ReactNode } from "react";
import Bubbles from "@/components/inner/Bubbles";
import InnerHero from "@/components/inner/InnerHero";
import ServiceCards from "@/components/inner/ServiceCards";
import type { Copy, ServicePageContent } from "@/content/service-pages";
import { UNDERWATER_SERVICES, serviceByPath, type ServiceImage } from "@/content/services";

// A full service page, built from the same blocks and motion as the Underwater Hull Cleaning page (service.js,
// service.css): hero with "Read more", the services beside a photo then as numbered cards, the reasons to choose
// Nereus as sliding cards, the in-water section beside a photo, the one-at-a-time FAQ, cards for the other services
// and the closing call to action. Content comes from content/service-pages.

// Pages that exist on this site. A service card's "Explore" link appears once the page it points to is here.
const ON_SITE = new Set(UNDERWATER_SERVICES.map((s) => s.path));

/** Lead paragraph, with the rest unfolding under "Read more" when there is more. `actions` sit before the toggle. */
function ReadMore({ id, copy, className = "", actions }: { id: string; copy: Copy; className?: string; actions?: ReactNode }) {
  const more = copy.more ?? [];
  return (
    <div className={`rm ${className}`.trim()} {...(more.length ? { "data-readmore": "" } : {})}>
      <p className="rm__lead">{copy.lead}</p>
      {more.length > 0 && (
        <div className="rm__more" id={id} inert>
          <div className="rm__body">
            {more.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      )}
      {(actions || more.length > 0) && (
        <div className="rm__actions">
          {actions}
          {more.length > 0 && (
            <button className="rm__toggle" type="button" aria-expanded="false" aria-controls={id}>
              <span className="rm__label">Read more</span>
              <span className="rm__icon" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Figure({ image }: { image: ServiceImage }) {
  return (
    <figure className="svc-figure" data-tide="">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        data-parallax="6"
      />
    </figure>
  );
}

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function ServicePage({ page }: { page: ServicePageContent }) {
  const { heading, enquiry } = serviceByPath(page.path);
  const { hero, services, why, afloat, faq, cta } = page;

  return (
    <>
      <InnerHero title={heading}>
        <ReadMore
          id="rmHero"
          copy={hero}
          className="svc-hero__copy"
          actions={
            <a className="btn" href="/contact-us" data-enquire="" data-service={enquiry}>
              Get In Touch With Us
            </a>
          }
        />
      </InnerHero>

      {/* SERVICES: the intro beside a photo, then every service as a card that rises in */}
      <section data-dive="" className="svc-sec hexfield svc-sec--why" aria-labelledby="servicesTitle">
        <div className="wrap">
          <div className="svc-split">
            <div className="svc-split__text">
              <h2 id="servicesTitle" data-split="">
                {services.title}
              </h2>
              <div className="rm">
                <p className="rm__lead">{services.intro}</p>
              </div>
            </div>
            <Figure image={services.image} />
          </div>
          <div className="svc-methods svc-methods--list" data-stagger="">
            {services.items.map(({ title, text, explore }, i) => (
              <article key={title} className="svc-method">
                <span className="svc-method__num" aria-hidden="true">
                  {num(i)}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                {explore && ON_SITE.has(explore.href) && (
                  <a className="svc-method__link" href={explore.href}>
                    {explore.label}
                    <i aria-hidden="true">→</i>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE: copy at reading width, reasons as cards that slide in row by row (service.js) */}
      <section data-dive="" className="svc-sec hexfield svc-sec--methods svc-sec--clip" aria-labelledby="whyTitle">
        <div className="wrap">
          <div className="svc-narrow">
            <h2 id="whyTitle" data-split="">
              {why.title}
            </h2>
            <ReadMore id="rmWhy" copy={why.copy} />
            <ul className="svc-adv">
              {why.reasons.map(({ title, text }, i) => (
                <li key={title} className="svc-adv__item">
                  <span className="svc-adv__num" aria-hidden="true">
                    {num(i)}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* IN THE WATER: photo first, copy beside it */}
      <section data-dive="" className="svc-sec hexfield svc-sec--adv" aria-labelledby="afloatTitle">
        <div className="wrap svc-split svc-split--flip">
          <div className="svc-split__text">
            <h2 id="afloatTitle" data-split="">
              {afloat.title}
            </h2>
            <ReadMore id="rmAfloat" copy={afloat.copy} />
          </div>
          <Figure image={afloat.image} />
        </div>
      </section>

      {/* FAQ: one question open at a time (service.js); the page adds the matching FAQPage structured data */}
      <section data-dive="" className="svc-sec hexfield svc-sec--faq" id="faq" aria-labelledby="faqTitle">
        <div className="wrap">
          <div className="svc-narrow svc-narrow--center">
            <h2 id="faqTitle" data-split="">
              {faq.title}
            </h2>
          </div>
          <div className="faq" id="faqList">
            {faq.items.map(({ question, answer }, i) => (
              <details key={question} className="faq__item">
                <summary>
                  <h3>
                    <span className="faq__num">{i + 1}.</span>
                    {question}
                  </h3>
                  <span className="faq__chev" aria-hidden="true" />
                </summary>
                <div className="faq__a">
                  <div>
                    <p>{answer}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceCards current={page.path} />

      {/* CLOSING CTA: light rays and rising bubbles behind the panel; the heading rolls in like a wave (service.js) */}
      <section data-dive="" className="svc-cta" aria-labelledby="ctaTitle">
        <div className="wrap">
          <div className="svc-cta__panel">
            <Bubbles />
            <h2 id="ctaTitle">{cta.title}</h2>
            {cta.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="svc-cta__actions">
              {cta.actions.map(({ label, href, enquire }, i) => (
                <a
                  key={label}
                  className={i === 0 ? "btn" : "btn btn--ghost"}
                  href={href}
                  {...(enquire ? { "data-enquire": "", "data-service": enquiry } : {})}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
