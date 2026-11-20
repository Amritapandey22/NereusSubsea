import type { ServicePageContent } from "./types";

// Copy is verbatim from the client's content sheet ("Main Services Landing Page" → Underwater Ship Repair); the long
// expanded intro is broken into shorter paragraphs. Photos are stand-ins from the site's existing media until the
// page's own photography is supplied. Underwater Welding's "Explore" link has no page named in the sheet yet.
export const UNDERWATER_SHIP_REPAIR: ServicePageContent = {
  path: "/underwater-ship-repair",
  description:
    "Underwater ship repair in Singapore: propeller, bow thruster and rudder repairs, underwater welding, plugging and blanking, carried out while vessels stay afloat.",
  hero: {
    lead: "Vessel damage and underwater equipment failures can affect operational efficiency and lead to costly delays. Nereus Subsea provides professional underwater ship repair services, including propeller repairs, bow thruster repairs, rudder repairs, underwater welding, plugging and blanking to help vessels address repair requirements while remaining afloat, wherever technically feasible.",
    more: [
      "Underwater ship repairs are essential for maintaining vessel integrity, operational reliability and safety. Submerged vessel components are constantly exposed to seawater, corrosion, marine growth and physical impact, which can result in damage requiring specialised repair solutions.",
      "Nereus Subsea provides comprehensive underwater ship repair services through experienced commercial divers, underwater welders and specialised technical teams. Our capabilities cover a wide range of underwater repairs, including bow thruster repair, propeller repair, rudder repair, cavitated propeller repair, rope cutter replacement, cofferdam installation, ship cutting, plugging and blanking, and underwater welding.",
      "Undertaking selected repairs while a vessel remains afloat can help reduce the need for unscheduled dry docking, minimise operational interruptions and support vessel availability. Our team assesses individual repair requirements and recommends suitable solutions based on the vessel's condition, location and operational circumstances.",
      "With a focus on technical expertise, quality workmanship and safe underwater operations, Nereus Subsea supports ship owners, ship managers, operators and charterers with reliable underwater repair solutions.",
    ],
  },
  services: {
    title: "Our Underwater Ship Repair Services",
    intro:
      "Nereus Subsea offers a comprehensive range of underwater ship repair services to address damage and maintenance requirements affecting submerged vessel components. Our experienced commercial diving teams undertake specialised repair activities using appropriate underwater equipment and techniques.",
    image: { src: "/assets/shared/services/repair.webp", width: 720, height: 1080, alt: "Welder repairing a ship's propeller" },
    items: [
      {
        title: "Bow Thruster Repair",
        text: "Bow thrusters are exposed to marine growth, corrosion and underwater damage that can affect their performance and manoeuvrability. Nereus Subsea provides specialised underwater bow thruster repair services to address identified damage and restore component functionality, subject to inspection and repair requirements.",
      },
      {
        title: "Propeller Repair",
        text: "Propeller damage, deformation and surface deterioration can affect propulsion efficiency and vessel performance. Nereus Subsea provides professional underwater propeller repair services to address identified propeller damage and help maintain effective vessel propulsion.",
      },
      {
        title: "Cofferdam Installation and Repair",
        text: "Cofferdams provide a temporary enclosed and controlled working space around selected underwater components, allowing specific repair and maintenance activities to be undertaken. Nereus Subsea offers cofferdam installation and customised cofferdam solutions based on vessel configuration and repair requirements.",
        explore: { label: "Explore Cofferdam Services", href: "/underwater-cofferdams" },
      },
      {
        title: "Rope Cutter Replacement",
        text: "A damaged or worn rope cutter can compromise its ability to protect the propeller shaft from ropes, fishing nets and other entanglements. Nereus Subsea provides underwater rope cutter replacement services to help maintain propeller protection and support reliable vessel operations.",
      },
      {
        title: "Rudder Repair",
        text: "Rudders are critical to vessel steering and manoeuvrability, and underwater damage or deterioration can affect their performance. Our underwater rudder repair services address identified damage and help maintain the condition and functionality of vessel steering components.",
        explore: { label: "Explore Rudder Repair", href: "/rudder-repair" },
      },
      {
        title: "Cavitated Propeller Repair",
        text: "Propeller cavitation can cause pitting, surface erosion and material deterioration over time, potentially affecting propulsion performance. Nereus Subsea provides specialised underwater cavitated propeller repair solutions to address affected areas and help restore propeller condition.",
      },
      {
        title: "Ship Cutting",
        text: "Underwater ship cutting is a specialised operation used for removing damaged or unwanted submerged structural components and carrying out specific repair requirements. Nereus Subsea provides underwater cutting services using suitable equipment and experienced commercial diving professionals.",
      },
      {
        title: "Underwater Plugging and Blanking",
        text: "Underwater plugging and blanking are essential for temporarily sealing sea chests, seawater inlets and outlets during selected repair and maintenance activities. Nereus Subsea provides specialised underwater plugging and blanking solutions to support controlled repair operations while helping prevent unwanted water ingress.",
        explore: { label: "Explore Plugging and Blanking", href: "/plugging-blanking" },
      },
      {
        title: "Underwater Welding",
        text: "Underwater welding is used to carry out specific repairs to submerged metal structures and vessel components. Nereus Subsea provides underwater welding services through experienced commercial diving and welding professionals, using appropriate techniques based on the repair requirements.",
      },
      {
        title: "Underwater Entanglement Removal",
        text: "Ropes, fishing nets, cables and other foreign objects can become entangled around propellers, shafts and other underwater vessel components. Nereus Subsea provides professional underwater entanglement removal services to clear obstructions and help restore safe and efficient vessel operation.",
      },
    ],
  },
  why: {
    title: "Why Choose Nereus Subsea for Underwater Ship Repairs?",
    copy: {
      lead: "Underwater ship repairs require specialised technical expertise, appropriate equipment and experienced commercial diving professionals. Nereus Subsea combines underwater repair capabilities with practical marine engineering knowledge to deliver reliable solutions for different vessel requirements.",
      more: [
        "Selecting the right underwater ship repair company is important for maintaining vessel condition and managing unexpected repair requirements. Repairs carried out below the waterline demand specialised knowledge, careful planning and appropriate equipment.",
        "Nereus Subsea supports vessel owners, ship managers, operators and charterers with a wide range of underwater repair solutions.",
      ],
    },
    reasons: [
      {
        title: "Experienced Commercial Divers and Welders",
        text: "Our experienced commercial diving and welding professionals undertake specialised underwater repair activities with attention to technical requirements, workmanship and operational safety.",
      },
      {
        title: "Comprehensive Repair Capabilities",
        text: "From propeller and rudder repairs to underwater welding, plugging, blanking and cofferdam installation, we support multiple underwater repair requirements through our service capabilities.",
      },
      {
        title: "Specialised Underwater Equipment",
        text: "We use suitable underwater tools and equipment to perform repair activities based on the nature of the work, vessel configuration and operating conditions.",
      },
      {
        title: "Reduced Unscheduled Dry-Docking Requirements",
        text: "Selected underwater repairs can be completed while vessels remain afloat, helping reduce the need for unscheduled dry docking and associated operational interruptions.",
      },
      {
        title: "International Service Coverage",
        text: "With offices in Singapore, Greece and the UAE, Nereus Subsea supports underwater repair requirements across key maritime markets and other ports within its service coverage.",
      },
    ],
  },
  afloat: {
    title: "Underwater Ship Repairs Without Unnecessary Dry Docking",
    copy: {
      lead: "Not every underwater repair requires a vessel to enter dry dock. Nereus Subsea provides specialised in-water repair solutions that allow selected repairs and maintenance activities to be undertaken while vessels remain afloat, depending on technical feasibility and operational conditions.",
      more: [
        "Unscheduled dry docking can result in additional costs, operational delays and disruptions to vessel schedules. For certain types of underwater damage and component failures, in-water repair solutions can provide a practical alternative.",
        "Nereus Subsea undertakes selected underwater repair activities, including propeller repairs, rudder repairs, underwater welding, plugging and blanking, and cofferdam installation, depending on the nature and extent of the damage.",
        "Our team evaluates the repair requirements, vessel condition and working environment before determining the most appropriate approach.",
        "By providing specialised underwater repair capabilities, we help ship owners and operators address specific maintenance requirements while potentially reducing unnecessary dry-docking periods and associated costs.",
      ],
    },
    image: {
      src: "/assets/underwater-ship-repair/specialist.webp",
      width: 720,
      height: 960,
      alt: "Commercial diver carrying out specialist work underwater",
    },
  },
  faq: {
    title: "Frequently Asked Questions About Underwater Ship Repair",
    items: [
      {
        question: "What is underwater ship repair?",
        answer:
          "Underwater ship repair involves repairing damaged or deteriorated vessel components below the waterline while the vessel remains afloat. It includes services such as propeller repair, rudder repair, bow thruster repair, underwater welding, plugging and blanking, and cofferdam installation.",
      },
      {
        question: "Can ship repairs be carried out without dry docking?",
        answer:
          "Yes. Certain underwater repairs can be performed while the vessel remains afloat, depending on the type and extent of damage, vessel condition and operational requirements. An initial assessment helps determine whether an in-water repair is suitable.",
      },
      {
        question: "What types of underwater ship repairs does Nereus Subsea provide?",
        answer:
          "Nereus Subsea provides a range of underwater ship repair services, including bow thruster repair, propeller repair, rudder repair, cavitated propeller repair, rope cutter replacement, ship cutting, cofferdam installation, plugging and blanking, underwater welding and entanglement removal.",
      },
      {
        question: "What is underwater welding used for in ship repairs?",
        answer:
          "Underwater welding is used to repair selected submerged metal structures and vessel components. It is performed by qualified underwater welding professionals using appropriate techniques based on the material, location and nature of the repair.",
      },
      {
        question: "What is a cofferdam in underwater ship repair?",
        answer:
          "A cofferdam is a temporary enclosed structure designed to create a controlled working space around a submerged component. It can help isolate selected areas from surrounding water, allowing certain repair and maintenance activities to be undertaken under suitable conditions.",
      },
      {
        question: "What is underwater plugging and blanking?",
        answer:
          "Underwater plugging and blanking involve temporarily sealing openings such as sea chests, seawater inlets and outlets. This helps control water ingress and supports selected underwater repair and maintenance operations.",
      },
      {
        question: "Why is propeller repair important?",
        answer:
          "Propeller damage, cavitation and surface deterioration can affect propulsion efficiency, vibration levels and vessel performance. Timely propeller repairs help address identified damage and maintain the condition of the propulsion system.",
      },
      {
        question: "When is underwater rudder repair required?",
        answer:
          "Underwater rudder repair may be necessary when inspections identify physical damage, corrosion, erosion or other deterioration affecting the rudder. The appropriate repair method depends on the extent and location of the damage.",
      },
      {
        question: "Can underwater repairs be carried out during vessel operations?",
        answer:
          "Selected underwater repairs can be performed while a vessel is afloat, but the vessel's operational status and the specific working conditions must be assessed. Some repair activities require the vessel to be stationary or certain equipment to be isolated.",
      },
      {
        question: "Where does Nereus Subsea provide underwater ship repair services?",
        answer:
          "Nereus Subsea has offices in Singapore, Greece and the UAE and supports underwater repair requirements across key maritime locations and other ports within its service coverage. Contact our team to confirm service availability at your vessel's location.",
      },
    ],
  },
  cta: {
    title: "Need Reliable Underwater Ship Repair Services?",
    text: [
      "When your vessel requires specialised underwater repairs, choosing an experienced service provider makes a difference. From propeller and rudder repairs to underwater welding, plugging and blanking, Nereus Subsea provides practical underwater repair solutions to support vessel condition and operational requirements.",
      "Contact our team to discuss your repair requirements and identify the right underwater ship repair solution for your vessel.",
    ],
    actions: [
      { label: "Contact Our Team", href: "/contact-us" },
      { label: "Request a Repair Service", href: "/contact-us", enquire: true },
    ],
  },
};
