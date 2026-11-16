// FAQPage structured data for search engines. Keep it in step with the questions shown on the page
// (components/hull-cleaning/Faq.tsx).
const FAQ = [
  {
    question: "What is underwater hull cleaning?",
    answer:
      "Underwater hull cleaning is the removal of marine growth and deposits from a vessel's submerged hull and, where included in the scope, underwater components such as propellers and rudders. It is carried out while the vessel remains afloat, where permitted and operationally suitable.",
  },
  {
    question: "Why do vessels require regular hull cleaning?",
    answer:
      "Marine growth can increase hull roughness and resistance, which may affect vessel speed and propulsion demand. Regular assessment and appropriately scheduled cleaning help manage biofouling and support vessel maintenance.",
  },
  {
    question: "How often should underwater hull cleaning be scheduled?",
    answer:
      "There is no single schedule that suits every vessel. Frequency depends on trading routes, water conditions, time spent at anchorage, vessel activity, antifouling coating and observed fouling levels. A vessel-specific inspection and maintenance plan is recommended.",
  },
  {
    question: "Does underwater hull cleaning affect the vessel's antifouling paint?",
    answer:
      "Cleaning can affect coatings if unsuitable tools, brush types or operating pressure are used. The method should be selected according to the coating manufacturer's guidance, coating condition and fouling level to minimise the risk of damage.",
  },
  {
    question: "What parts of the vessel can be cleaned underwater?",
    answer:
      "Depending on access and the agreed scope, cleaning may cover flat bottom and vertical hull areas, propellers, rudders, sea chests and gratings, thruster tunnels and bulbous bow areas.",
  },
  {
    question: "How does hull cleaning help fuel efficiency?",
    answer:
      "Biofouling can increase hull roughness and hydrodynamic drag. Removing suitable fouling can reduce this additional resistance and support more efficient operation. The actual effect on fuel consumption depends on vessel design, speed, operating conditions and the extent of fouling.",
  },
  {
    question: "Is underwater hull cleaning permitted in Singapore?",
    answer:
      "Underwater hull cleaning is subject to applicable local requirements and permissions. The permitted method and conditions may depend on the location, fouling type, coating, debris-management arrangements and relevant authority requirements. Confirm approvals before work begins.",
  },
  {
    question: "Can hull cleaning be carried out at anchorage or alongside?",
    answer:
      "It may be possible, depending on the location, port permissions, vessel schedule, access, weather and sea conditions. The proposed work location and method should be checked against applicable requirements before confirming the operation.",
  },
  {
    question: "How long does underwater hull cleaning take?",
    answer:
      "Duration depends on vessel size, the areas to be cleaned, fouling severity, access, visibility, sea conditions, equipment and any operational restrictions. A more reliable estimate can be provided after the scope and vessel details are reviewed.",
  },
  {
    question: "Is propeller polishing included in hull cleaning?",
    answer:
      "Propeller polishing is a distinct service and should be confirmed as part of the agreed scope. Vessel operators can ask Nereus Subsea whether propeller cleaning or polishing can be arranged alongside the requested hull-cleaning work.",
  },
  {
    question: "What equipment is used for underwater hull cleaning?",
    answer:
      "Equipment may include diver-operated brushes, manual cleaning tools and other specialist systems suitable for the task. The equipment used should be selected according to the hull coating, fouling condition, work scope and local requirements.",
  },
  {
    question: "Can an inspection report be provided after cleaning?",
    answer:
      "Reporting arrangements should be agreed when the service is booked. Where included in the scope, a report may contain underwater photographs or video and observations about cleaned areas, visible coating condition and items requiring further attention.",
  },
];

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
