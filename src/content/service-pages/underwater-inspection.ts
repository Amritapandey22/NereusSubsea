import type { ServicePageContent } from "./types";

// Copy is verbatim from the client's content sheet ("Main Services Landing Page" → Underwater Inspection). The hero's
// second paragraph (broken in two here) unfolds under "Read more", as on the other service pages; the "Why choose"
// section has no expanded text in the sheet, so it shows its lead alone. Photos are stand-ins from the site's existing
// media until the page's own photography is supplied. Clearance Measurements' "Explore" link has no page named in
// the sheet yet.
export const UNDERWATER_INSPECTION: ServicePageContent = {
  path: "/underwater-inspection",
  description:
    "Underwater inspection in Singapore: CCTV and hull coating inspections, sea chest inspections, In-Water Surveys and UWILD support using commercial divers and ROVs.",
  hero: {
    lead: "Nereus Subsea provides professional underwater inspection and survey services for commercial vessels, ships and marine structures. Using experienced commercial divers, ROV technology and specialised inspection equipment, we help assess underwater asset conditions and support safe, efficient vessel operations.",
    more: [
      "Underwater inspections are essential for monitoring a vessel’s hull condition, identifying underwater damage and assessing critical components that may not be accessible during routine above-water inspections. Regular inspections help ship owners, operators and managers make informed maintenance decisions and address potential issues before they develop into more significant problems.",
      "Nereus Subsea delivers a range of underwater inspection and survey solutions, including hull coating assessments, CCTV inspections, internal sea chest inspections, in-water surveys, clearance measurements and underwater inspections in lieu of dry-docking (UWILD). Our inspection approach is selected according to the vessel's requirements, inspection scope and applicable class or regulatory requirements.",
    ],
  },
  services: {
    title: "Our Underwater Inspection Services",
    intro:
      "We provide a comprehensive range of underwater inspection and survey services to assess vessel condition, examine critical underwater components and support maintenance planning. Our services combine experienced inspection teams with suitable underwater technologies to deliver reliable findings and documentation.",
    image: {
      src: "/assets/shared/services/underwater-inspection.webp",
      width: 1280,
      height: 720,
      alt: "Commercial diver inspecting a ship's fouled hull by hand",
    },
    items: [
      {
        title: "CCTV Inspection",
        text: "Our underwater CCTV inspection services provide real-time visual monitoring and recorded footage of submerged vessel areas and components. This helps vessel owners and technical teams review underwater conditions and identify visible damage, defects or areas requiring further attention.",
        explore: { label: "Explore CCTV Inspection", href: "/cctv-inspection" },
      },
      {
        title: "Underwater Hull Coating Inspection",
        text: "We inspect underwater hull coatings to assess their visible condition and identify coating deterioration, damage and areas of concern. The inspection findings can help vessel operators plan appropriate maintenance and protect hull integrity.",
      },
      {
        title: "Internal Sea Chest Inspection",
        text: "Our internal sea chest inspections help assess the condition of sea chest compartments, gratings and accessible internal surfaces. These inspections can help identify marine growth, corrosion, obstructions and visible damage that may affect the vessel's seawater intake system.",
        explore: { label: "Explore Sea Chest Inspection", href: "/seachest-internal-inspection" },
      },
      {
        title: "IWS – In-Water Survey",
        text: "In-Water Survey (IWS) involves examining the underwater sections of a vessel while it remains afloat. It provides an alternative to conventional dry-docking for eligible inspections, subject to the applicable classification society requirements, survey scope and operating conditions.",
        explore: { label: "Explore In-Water Survey", href: "/underwater-survey" },
      },
      {
        title: "Underwater Clearance Measurements",
        text: "We undertake underwater clearance measurements to assess critical clearances around components such as rudders and tail-end shafts. These measurements support machinery condition assessments and help determine whether clearances remain within the specified limits.",
      },
      {
        title: "Sale & Purchase Inspection",
        text: "Our sale and purchase inspection support helps buyers and sellers assess a vessel's physical and documented condition during a transaction. The inspection scope can include underwater hull condition, available survey records, repair history and relevant class and statutory documentation.",
        explore: { label: "Explore Sale & Purchase Inspection", href: "/sale-purchase-inspection" },
      },
      {
        title: "Survey of Marine Structures",
        text: "Nereus Subsea provides underwater inspection and survey support for marine structures exposed to challenging underwater environments. Our teams assess accessible submerged areas to identify visible deterioration, damage and other conditions that may require maintenance or repair.",
        explore: { label: "Explore Marine Structure Surveys", href: "/underwater-survey" },
      },
      {
        title: "UWILD – Underwater Inspection in Lieu of Dry-Docking",
        text: "Underwater Inspection in Lieu of Dry-Docking (UWILD) involves inspecting specified underwater parts of a vessel while it remains afloat, using divers or remotely operated vehicles (ROVs), as appropriate. We support UWILD requirements in coordination with the vessel's management and relevant classification society.",
      },
    ],
  },
  why: {
    title: "Why Choose Nereus Subsea for Underwater Inspection?",
    copy: {
      lead: "Nereus Subsea combines commercial diving expertise, underwater inspection capabilities and specialised equipment to support vessel owners and operators. We focus on delivering practical inspection solutions, clear findings and dependable service coordination.",
    },
    reasons: [
      {
        title: "Experienced Underwater Inspection Teams",
        text: "Our underwater operations are carried out by experienced personnel with expertise in commercial diving and marine inspection activities. The team and equipment are selected according to the nature and requirements of each assignment.",
      },
      {
        title: "ROV and Diver-Based Inspection Capabilities",
        text: "We use suitable inspection methods based on the vessel, underwater conditions and scope of work. ROV-based and diver-based approaches can support different inspection requirements, depending on accessibility, visibility and operational considerations.",
      },
      {
        title: "Inspection Reporting and Visual Documentation",
        text: "Visual records and inspection findings help vessel owners, managers and technical teams understand the condition of underwater components. The reporting scope is aligned with the agreed inspection requirements.",
      },
      {
        title: "Support for Class and Regulatory Requirements",
        text: "We support underwater surveys and inspections associated with applicable vessel and classification requirements. The inspection scope, procedures and acceptance criteria are coordinated with the relevant stakeholders.",
      },
      {
        title: "International Service Coverage",
        text: "With offices in Singapore, Greece and the UAE, Nereus Subsea supports underwater inspection requirements across multiple international maritime locations. Service availability is coordinated according to the vessel's location, operational requirements and project scope.",
      },
    ],
  },
  afloat: {
    title: "Reliable Underwater Inspections to Support Vessel Operations",
    copy: {
      lead: "Understanding the condition of a vessel below the waterline is essential for effective maintenance planning and operational decision-making. Nereus Subsea provides underwater inspection solutions that help identify visible defects, assess critical components and support timely maintenance interventions.",
      more: [
        "Depending on the vessel's requirements, inspections can be planned using commercial divers, underwater CCTV systems or ROV technology. The selected approach considers factors such as water visibility, accessibility, inspection objectives and applicable survey requirements.",
        "By identifying underwater conditions and documenting inspection findings, ship owners and operators can make informed decisions about repairs, maintenance and further technical assessments. Where appropriate and accepted by the relevant classification society, in-water inspection methods may also help reduce the need for conventional dry-docking for specific survey requirements.",
      ],
    },
    image: {
      src: "/assets/shared/photos/hull-inspection.jpg",
      width: 1280,
      height: 720,
      alt: "Two divers surveying a ship's hull with a camera and lights",
    },
  },
  faq: {
    title: "Frequently Asked Questions About Underwater Inspection",
    items: [
      {
        question: "What is underwater inspection?",
        answer:
          "Underwater inspection is the examination of a vessel's submerged sections and components to assess their condition. It can involve checking the hull, coatings, propeller, rudder, sea chests and other underwater structures using divers, CCTV systems or ROVs.",
      },
      {
        question: "Why is underwater inspection important for ships?",
        answer:
          "Underwater inspection helps identify visible damage, corrosion, coating deterioration, marine growth and other potential issues below the waterline. The findings support maintenance planning, vessel condition assessments and operational decision-making.",
      },
      {
        question: "What types of underwater inspections does Nereus Subsea provide?",
        answer:
          "Nereus Subsea provides CCTV inspection, hull coating inspection, internal sea chest inspection, In-Water Survey, clearance measurements, sale and purchase inspection, marine structure surveys and UWILD support.",
      },
      {
        question: "What is the difference between diver-based and ROV-based inspection?",
        answer:
          "Diver-based inspections involve trained commercial divers physically examining accessible underwater areas. ROV-based inspections use remotely operated vehicles equipped with cameras and other suitable equipment to capture underwater visuals. The appropriate method depends on the inspection scope, underwater conditions and accessibility.",
      },
      {
        question: "What is an In-Water Survey (IWS)?",
        answer:
          "An In-Water Survey is an inspection of a vessel's underwater sections while it remains afloat. It may be accepted as an alternative to dry-docking for eligible surveys, subject to the requirements of the relevant classification society.",
      },
      {
        question: "What is UWILD?",
        answer:
          "UWILD stands for Underwater Inspection in Lieu of Dry-Docking. It is an underwater examination of specified vessel areas carried out while the vessel remains afloat, subject to applicable class requirements and approval.",
      },
      {
        question: "What is included in an underwater hull inspection?",
        answer:
          "An underwater hull inspection may include examining the hull plating, coating condition, visible damage, corrosion, marine growth and other accessible underwater areas. The exact inspection scope depends on the vessel and the purpose of the survey.",
      },
      {
        question: "Can underwater inspections be carried out while a vessel is afloat?",
        answer:
          "Yes. Many underwater inspections can be conducted while a vessel remains afloat, depending on the inspection method, vessel condition, location and operational requirements. Certain surveys must also meet classification society criteria.",
      },
      {
        question: "How often should a vessel undergo underwater inspection?",
        answer:
          "The inspection frequency depends on the vessel's maintenance programme, operating conditions, class requirements and applicable regulations. Ship owners and managers should coordinate inspection intervals with their classification society and technical management team.",
      },
      {
        question: "Where does Nereus Subsea provide underwater inspection services?",
        answer:
          "Nereus Subsea has offices in Singapore, Greece and the UAE and supports projects across multiple international maritime locations. Service availability depends on the vessel's location, project scope and operational requirements.",
      },
    ],
  },
  cta: {
    title: "Need Professional Underwater Inspection Services?",
    text: [
      "Whether you require an underwater hull inspection, CCTV inspection, In-Water Survey or UWILD support, Nereus Subsea can help identify a suitable inspection approach for your vessel. Contact our team to discuss your requirements and coordinate an underwater inspection.",
    ],
    actions: [
      { label: "Contact Our Team", href: "/contact-us" },
      { label: "Explore Our Services", href: "/#services" },
    ],
  },
};
