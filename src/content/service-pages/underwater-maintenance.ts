import type { ServicePageContent } from "./types";

// Copy is verbatim from the client's content sheet ("Main Services Landing Page" → Underwater Maintenance).
// Photos are stand-ins from the site's existing media until the page's own photography is supplied.
export const UNDERWATER_MAINTENANCE: ServicePageContent = {
  path: "/underwater-maintenance",
  description:
    "Professional underwater ship maintenance from Nereus Subsea: hull cleaning, propeller polishing, anode replacement, ROV hull inspection and sea chest cleaning.",
  hero: {
    lead: "Maintaining a vessel's underwater condition is essential for operational efficiency, safety and long-term performance. Nereus Subsea provides professional underwater maintenance services, including hull cleaning, propeller polishing, anode replacement, ROV hull inspection and sea chest cleaning to keep vessels in optimal condition.",
    more: [
      "Underwater maintenance is an essential part of vessel upkeep, helping ship owners and operators maintain the condition, performance and reliability of their vessels. Constant exposure to seawater, marine growth and harsh operating conditions can affect submerged vessel components, leading to corrosion, biofouling and deterioration over time.",
      "Nereus Subsea delivers comprehensive underwater ship maintenance services to address these challenges while vessels remain afloat, wherever the work is technically and operationally feasible. Our capabilities include underwater hull cleaning, propeller polishing, anode replacement, ROV hull inspection and sea chest cleaning.",
      "With experienced commercial diving professionals and specialised underwater equipment, we provide practical maintenance solutions tailored to individual vessel requirements. Our focus is to support vessel efficiency, reduce unnecessary maintenance interruptions and help extend the service life of underwater assets.",
    ],
  },
  services: {
    title: "Our Underwater Maintenance Services",
    intro:
      "Nereus Subsea offers specialised underwater maintenance services designed to maintain vessel performance and the condition of submerged components. From underwater inspections and cleaning to component maintenance and repairs, we provide solutions to meet essential vessel maintenance requirements.",
    image: {
      src: "/assets/shared/services/underwater-maintenance.webp",
      width: 1280,
      height: 720,
      alt: "Commercial diver servicing a vessel's underwater equipment",
    },
    items: [
      {
        title: "ROV Hull Inspection",
        text: "Nereus Subsea provides advanced ROV hull inspection services using remotely operated vehicle technology to assess the condition of submerged vessel components. Our ROV inspection capabilities support detailed underwater visual assessments and help identify marine growth, coating deterioration and visible damage.",
        explore: { label: "Explore ROV Hull Inspection", href: "/rov-hull-inspection-services" },
      },
      {
        title: "Underwater Anode Replacement",
        text: "Protect your vessel's submerged structures against corrosion with professional underwater anode replacement services. Nereus Subsea provides anode replacement and underwater welding solutions to maintain the effectiveness of vessel cathodic protection systems.",
      },
      {
        title: "Underwater Hull Cleaning",
        text: "Marine growth and biofouling on a vessel's hull can increase drag, reduce speed and contribute to higher fuel consumption. Nereus Subsea provides professional underwater hull cleaning services to remove accumulated marine growth while taking care to protect the hull coating.",
        explore: { label: "Explore Underwater Hull Cleaning", href: "/underwater-hull-cleaning" },
      },
      {
        title: "Underwater Propeller Polishing",
        text: "A fouled or rough propeller surface can affect propulsion efficiency and increase operational resistance. Our underwater propeller polishing services help remove marine growth and surface deposits to maintain a smoother propeller surface and support vessel performance.",
        explore: { label: "Explore Underwater Propeller Polishing", href: "/propeller-polishing" },
      },
      {
        title: "Sea Chest Cleaning",
        text: "Nereus Subsea provides underwater sea chest cleaning to remove accumulated marine growth, debris and obstructions from sea chest gratings and accessible internal areas. Our services help maintain seawater intake flow and support the proper functioning of connected vessel systems.",
        explore: { label: "Explore Sea Chest Cleaning", href: "/seachest-cleaning" },
      },
    ],
  },
  why: {
    title: "Why Choose Nereus Subsea for Underwater Maintenance?",
    copy: {
      lead: "Choose Nereus Subsea for reliable underwater maintenance solutions backed by experienced commercial diving professionals and specialised underwater technology. We support ship owners, ship managers and vessel operators with practical services focused on vessel condition, operational efficiency and maintenance requirements.",
      more: [
        "Underwater ship maintenance requires technical knowledge, specialised equipment and a clear understanding of vessel operating conditions. Choosing an experienced underwater service provider helps ensure that maintenance requirements are assessed and addressed appropriately.",
        "Nereus Subsea combines commercial diving capabilities with underwater inspection and maintenance technology to support a wide range of vessel requirements.",
      ],
    },
    reasons: [
      {
        title: "Experienced Commercial Diving Teams",
        text: "Our experienced commercial diving professionals undertake underwater inspection, cleaning and maintenance activities with attention to vessel requirements and operational safety.",
      },
      {
        title: "Specialised Underwater Equipment",
        text: "We use appropriate underwater tools and equipment for hull cleaning, propeller polishing, anode replacement and other maintenance activities.",
      },
      {
        title: "Advanced ROV Inspection Capabilities",
        text: "Our Deep Trekker Revolution ROV enhances underwater visual inspection capabilities, supporting detailed assessments of submerged vessel components.",
      },
      {
        title: "Reduced Dry-Docking Requirements",
        text: "Selected underwater maintenance activities can be performed while vessels remain afloat, helping reduce the need for dry docking for every maintenance requirement.",
      },
      {
        title: "International Service Coverage",
        text: "With offices in Singapore, Greece and the UAE, we support underwater maintenance requirements across key maritime markets and other ports within our service coverage.",
      },
    ],
  },
  afloat: {
    title: "Underwater Maintenance Without Unnecessary Downtime",
    copy: {
      lead: "Vessel maintenance does not always require a dry-docking period. Nereus Subsea provides specialised underwater maintenance services that allow selected inspection, cleaning and repair activities to be performed while vessels remain afloat, depending on operational and technical requirements.",
      more: [
        "Dry docking is an important part of vessel maintenance, but certain underwater maintenance activities can be completed without taking the vessel out of the water.",
        "Underwater hull cleaning, propeller polishing, anode replacement, sea chest cleaning and selected underwater repairs can often be performed while the vessel is afloat, subject to the nature of the work and applicable safety and operational requirements.",
        "These services help ship owners and operators address specific maintenance needs while potentially reducing unnecessary docking requirements and associated operational interruptions.",
        "Nereus Subsea works with vessel operators to understand their maintenance requirements and identify suitable underwater service solutions.",
      ],
    },
    image: {
      src: "/assets/shared/photos/hull-cleaning-diver.jpg",
      width: 1280,
      height: 720,
      alt: "Diver cleaning a ship's hull underwater",
    },
  },
  faq: {
    title: "Frequently Asked Questions About Underwater Maintenance",
    items: [
      {
        question: "What is underwater ship maintenance?",
        answer:
          "Underwater ship maintenance refers to the inspection, cleaning, repair and upkeep of submerged vessel components while the vessel is afloat. It includes services such as underwater hull cleaning, propeller polishing, anode replacement, sea chest cleaning and underwater repairs.",
      },
      {
        question: "What services are included in underwater maintenance?",
        answer:
          "Underwater maintenance includes several specialised services, such as ROV hull inspection, underwater hull cleaning, propeller polishing, underwater anode replacement and sea chest cleaning. The required services depend on the vessel's condition and maintenance requirements.",
      },
      {
        question: "Why is regular underwater hull cleaning important?",
        answer:
          "Regular underwater hull cleaning helps remove marine growth and biofouling from the vessel's hull. Excessive fouling increases drag and can affect vessel speed, propulsion efficiency and fuel consumption. Cleaning also helps maintain the condition of the hull coating.",
      },
      {
        question: "Can underwater ship maintenance be carried out without dry docking?",
        answer:
          "Yes. Several underwater maintenance activities, including hull cleaning, propeller polishing, anode replacement and sea chest cleaning, can be performed while the vessel remains afloat. However, feasibility depends on the nature of the work, vessel condition, location and operational requirements.",
      },
      {
        question: "What is the purpose of underwater anode replacement?",
        answer:
          "Underwater anode replacement helps maintain a vessel's cathodic protection system. Sacrificial anodes gradually deteriorate while protecting submerged metal structures from corrosion. Replacing consumed or damaged anodes helps maintain corrosion protection.",
      },
      {
        question: "How does propeller polishing improve vessel performance?",
        answer:
          "Marine growth and surface deposits on propellers can increase resistance and affect propulsion efficiency. Underwater propeller polishing removes accumulated fouling and helps maintain a smoother propeller surface, supporting more efficient vessel operation.",
      },
      {
        question: "What is ROV hull inspection?",
        answer:
          "ROV hull inspection uses a Remotely Operated Vehicle equipped with underwater cameras and inspection tools to examine submerged vessel components. It helps identify visible marine growth, coating deterioration and other underwater conditions without requiring divers to perform every inspection activity.",
      },
      {
        question: "Why is sea chest cleaning necessary?",
        answer:
          "Sea chest cleaning removes accumulated marine growth, debris and obstructions from sea chest gratings and accessible internal areas. Regular cleaning helps maintain seawater intake flow and supports the proper functioning of connected vessel systems.",
      },
      {
        question: "How often should underwater maintenance be carried out?",
        answer:
          "The frequency of underwater maintenance depends on vessel type, operating conditions, trading routes, marine growth levels, coating condition and maintenance history. Periodic underwater inspections can help determine when cleaning, repairs or component replacements are required.",
      },
      {
        question: "Where does Nereus Subsea provide underwater maintenance services?",
        answer:
          "Nereus Subsea has offices in Singapore, Greece and the UAE and supports underwater maintenance requirements across key maritime locations and other ports within its service coverage. Contact our team to discuss service availability at your vessel's location.",
      },
    ],
  },
  cta: {
    title: "Need Professional Underwater Maintenance Services?",
    text: [
      "Whether you require underwater hull cleaning, propeller polishing, anode replacement, ROV hull inspection or sea chest cleaning, Nereus Subsea can support your vessel's underwater maintenance requirements.",
      "Get in touch with our team to discuss your vessel's condition and identify the right underwater maintenance solution.",
    ],
    actions: [
      { label: "Contact Our Team", href: "/contact-us" },
      { label: "Request a Service", href: "/contact-us", enquire: true },
    ],
  },
};
