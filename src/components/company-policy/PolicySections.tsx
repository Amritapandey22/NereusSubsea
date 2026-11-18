import type { ReactNode } from "react";

// COMPANY POLICY: four policies, each with its title pinned beside the text on wide screens and stacked above it on
// narrow ones. Wording is the client's, from nereussubsea.com/company-policy.
const TARGET_ZERO = ["Zero Accident", "Zero Harm to People", "Zero Damage to Environment", "Zero Damage to Property"];

const HSE_COMMITMENTS = [
  "Manage Health, Safety and Environmental matters as a core business activity.",
  "Implement a systematic approach to Health, Safety and Environment to ensure compliance with rules and regulations, Interactional codes and standards, mandatory conventions, customer requirements and best practices",
  "Proactive identification of hazards and manage risks to people, property and environment to As Low As Reasonably Possible (ALARP).",
  "Promote a positive Health, Safety and Environmental culture throughout our organization.",
  "Prevent pollution and minimise waste in our operations.",
  "Develop and assess the competency of our employees to ensure we meet Health, Safety and Environmental objectives and targets",
  "Communicate our commitment to this policy to all stakeholders and interested parties and contribute to sustainable development.",
  "Review this policy periodically to ensure that it remains relevant and appropriate to our organization.",
];

const QUALITY_COMMITMENTS = [
  "Quality is a top priority for all our employees.",
  "We shall assure compliance with requirements, and conduct all our business with uncompromising integrity and professionalism.",
  "Our customers are the ultimate judges of the quality of our services.",
  "Complaints and comments from customers are valuable inputs for improvement and shall be treated accordingly.",
  "We will pursue continuous improvement and innovation, to create a competitive advantage for our customers and ourselves.",
  "Quality shall be measured, evaluated and documented.",
  "We will abide by quality standards as strict as those required from our customers.",
  "Everyone in Nereus Subsea shall be trained and encouraged to contribute to the quality effort, and empowered to pursue our quality interests.",
];

// Also listed in the footer's Company Policies column, each linking to its section here (/company-policy#id).
export const POLICIES = [
  { id: "hse", title: "Health, Safety & Environment Policy" },
  { id: "quality", title: "Quality Policy" },
  { id: "ethics", title: "Code of Business Conduct & Ethics" },
  { id: "confidentiality", title: "Confidential Information Protection" },
] as const;

const TONES = ["svc-sec--why", "svc-sec--methods", "svc-sec--pro", "svc-sec--ink"];

function TickList({ items }: { items: string[] }) {
  return (
    <ul className="tick-list tick-list--single" data-stagger="">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Policy({ index, children }: { index: number; children: ReactNode }) {
  const { id, title } = POLICIES[index];
  return (
    <section data-dive="" className={`svc-sec hexfield ${TONES[index]}`} id={id} aria-labelledby={`${id}Title`}>
      <div className="wrap policy">
        <div className="policy__head">
          <span className="svc-adv__num policy__num" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 id={`${id}Title`} data-split="">
            {title}
          </h2>
        </div>
        <div className="policy__body">{children}</div>
      </div>
    </section>
  );
}

export function PolicyIndex() {
  return (
    <nav className="policy-nav" aria-label="Policies on this page">
      <div className="wrap">
        <ul className="policy-nav__list">
          {POLICIES.map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`}>{title}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default function PolicySections() {
  return (
    <>
      <Policy index={0}>
        <p className="rm__lead">
          Nereus Subsea is fully committed to achieving Health, Safety &amp; Environment excellence in our business
          operations. All Nereus Subsea employees, partners and contractors have personal responsibility to strive for
          “Target Zero” goals and objectives:
        </p>
        <ul className="zero-grid" data-stagger="">
          {TARGET_ZERO.map((goal) => (
            <li key={goal} className="svc-method zero">
              <span className="svc-adv__num zero__num" aria-hidden="true">
                0
              </span>
              {goal}
            </li>
          ))}
        </ul>
        <p className="policy__label">To meet Target Zero, we are committed to:</p>
        <TickList items={HSE_COMMITMENTS} />
      </Policy>

      <Policy index={1}>
        <p className="rm__lead">
          Nereus Subsea is committed to deliver Quality services that meets the requirements and expectations of all
          parties, within the framework of statutory rules and regulations, through safe, efficient and cost-effective
          execution. Nereus Subsea will apply the principles of Quality Management as a companywide commitment to
          achieve the Quality Objective.
        </p>
        <p className="policy__label">The following commitments shall apply:</p>
        <TickList items={QUALITY_COMMITMENTS} />
      </Policy>

      <Policy index={2}>
        <h3>We operate fairly, with honesty and integrity</h3>
        <p>
          We, at Nereus Subsea, perform our operations with honesty and morality in any place of the world in which we
          are operational. We constantly improve the quality of services, products and operations and we maintain our
          fame, honesty, fairness, respect, responsibility, integrity, trust and our good business judgement. There is
          no illegal or unethical conduct on behalf of either the directors or the employees that is to the benefit of
          the company. We, at Nereus Subsea, will not jeopardize our principles for the short-term benefit. We all ought
          to maintain the high standards of our personal integrity. This code has been conducted as a guidance means to
          making decisions according to the basic values of our company, the honesty and integrity expected from every
          person employed in this organization. Our professional ethics is to have the courage to say and do the right
          thing. To have the integrity to deal with others with respect. To avoid conflict of interest between personal
          and professional relationships. The entire staff of Nereus Subsea has an ethical behaviour, thus contributing
          to the high esteem the company has gained.
        </p>
        <h3>Respectable working environment.</h3>
        <p>
          Nereus Subsea is a global service provider and we all have our part in ensuring that our workplace is
          respected and professional. We all are expected to:
        </p>
        <TickList
          items={[
            "Promote a working environment without discrimination or harassment due to race, colour, religion, sex, nationality, disability or any other factor.",
            "Perform our operations in full compliance with the international standards of environmental practice",
          ]}
        />
      </Policy>

      <Policy index={3}>
        <p className="rm__lead">
          Being assigned confidential information is part of our daily work in Nereus Subsea. This information is
          property of our business associates or property. This information is kept in the company and is not available
          to any third party.
        </p>
        <p className="policy__label">The nature of this information is, but not limited to:</p>
        <TickList
          items={[
            "Technical information.",
            "Designs, Drawings or Plans",
            "Pictures, videos or other digital copies.",
            "Personal information.",
          ]}
        />
        <p className="policy__label">All employees of Nereus Subsea are committed to:</p>
        <TickList
          items={[
            "Not discuss confidential information with or in the presence of any non-authorized person.",
            "Even after leaving the organization, they are not permitted to share this information without written authorization.",
          ]}
        />
      </Policy>
    </>
  );
}
