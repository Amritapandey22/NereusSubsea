import Bubbles from "@/components/inner/Bubbles";
import EnquiryForm from "@/components/layout/EnquiryForm";

// CONTACT US: the enquiry form (the same one the dialog uses, wired by scripts/site.js) beside the three branches,
// then the closing statement. Details are the client's.
const OFFICES = [
  {
    name: "UAE",
    lines: [
      { label: "Telephone No", value: "(+971) 54 581 7767", href: "tel:+971545817767" },
      { label: "Email", value: "enquiry@nereussubsea.com", href: "mailto:enquiry@nereussubsea.com" },
    ],
  },
  {
    name: "Singapore",
    lines: [
      { label: "Mobile Phone", value: "(+65) 82016990", href: "tel:+6582016990" },
      { label: "Email", value: "enquiry@nereussubsea.com", href: "mailto:enquiry@nereussubsea.com" },
    ],
  },
  {
    name: "Greece",
    lines: [
      { label: "Telephone No", value: "(+30) 210 965 2707", href: "tel:+302109652707" },
      { label: "Mobile No", value: "(+30) 6940 502 298", href: "tel:+306940502298" },
      { label: "Email", value: "enquiry@nereussubsea.com", href: "mailto:enquiry@nereussubsea.com" },
    ],
  },
];

export function ContactMain() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--to-ink" aria-labelledby="formTitle">
      <div className="wrap contact">
        <div className="contact__form" data-enquiry-inline="">
          <h2 id="formTitle" data-split="">
            Enquiry Form
          </h2>
          <EnquiryForm prefix="contact" after="again" />
        </div>
        <ul className="contact__offices" data-stagger="">
          {OFFICES.map(({ name, lines }) => (
            <li key={name} className="svc-method office-card">
              <h3>{name}</h3>
              <dl>
                {lines.map(({ label, value, href }) => (
                  <div key={label}>
                    <dt>{label}:</dt>
                    <dd>
                      <a href={href}>{value}</a>
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactClosing() {
  return (
    <section data-dive="" className="svc-cta" aria-labelledby="ctaTitle">
      <div className="wrap">
        <div className="svc-cta__panel">
          <Bubbles />
          <h2 id="ctaTitle">Have an underwater service requirement?</h2>
          <p className="svc-cta__strong">
            Skip the Brokers. Talk Directly to the Underwater Service Provider. Speak directly with Nereus Subsea.
          </p>
          <p>
            Whether you require inspection, cleaning, repair, ROV services or biofouling management support, our team
            can discuss your requirement and the appropriate service approach.
          </p>
        </div>
      </div>
    </section>
  );
}
