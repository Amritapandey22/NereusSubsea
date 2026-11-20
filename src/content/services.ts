// The six underwater services: the homepage Services section, the menu's Underwater Services list, and the service
// pages (and their "Other Underwater Services" cards) all read this list. Paths match the live nereussubsea.com
// pages. Hull Cleaning, Maintenance, Ship Repair and Inspection have their full content; the others show "Content to
// be added".
export type ServiceImage = { src: string; width: number; height: number; alt: string };

export type UnderwaterService = {
  title: string;
  /** Title on the service's own page (the live site's page name). */
  heading: string;
  /** Page path (also the live site's URL path). */
  path: string;
  /** Breadcrumb label on the service's page. */
  crumb: string;
  /** Homepage description. */
  text: string;
  /** One line for the service cards on other service pages. */
  short: string;
  image: ServiceImage;
  /** Option preselected in the enquiry form (lib/enquiry.ts ENQUIRY_SERVICES). */
  enquiry: string;
  /** Buttons on the service's homepage slide; without them, one button to the service's own page. */
  links?: { label: string; href: string }[];
};

export const UNDERWATER_SERVICES: UnderwaterService[] = [
  {
    title: "Underwater Maintenance",
    heading: "Professional Underwater Ship Maintenance Services",
    path: "/underwater-maintenance",
    crumb: "Underwater maintenance",
    text: "Keep your vessel performing at its best with professional underwater maintenance solutions. We undertake specialised underwater servicing to support vessel reliability and minimise operational disruptions.",
    short: "Specialised underwater servicing to support vessel reliability.",
    image: {
      src: "/assets/shared/services/underwater-maintenance.webp",
      width: 1280,
      height: 720,
      alt: "Commercial diver servicing a vessel's underwater equipment",
    },
    enquiry: "Underwater Maintenance",
  },
  {
    title: "Underwater Repairs",
    heading: "Professional Underwater Ship Repair Services in Singapore",
    path: "/underwater-ship-repair",
    crumb: "Underwater ship repair",
    text: "Address underwater defects with reliable repair solutions for vessels and marine structures. Our experienced teams undertake specialised underwater repair operations to support asset integrity and operational continuity.",
    short: "Repair solutions for vessels and marine structures, in the water.",
    image: { src: "/assets/shared/services/repair.webp", width: 720, height: 1080, alt: "Welder repairing a ship's propeller" },
    enquiry: "Underwater Repair",
  },
  {
    title: "Underwater Inspection",
    heading: "Professional Underwater Inspection Services in Singapore",
    path: "/underwater-inspection",
    crumb: "Underwater inspection",
    text: "Gain a clearer understanding of your vessel's underwater condition through professional inspection services. We assess hulls, propellers, and submerged structures to help identify defects and maintenance requirements.",
    short: "Assessment of hulls, propellers and submerged structures.",
    image: {
      src: "/assets/shared/services/underwater-inspection.webp",
      width: 1280,
      height: 720,
      alt: "Commercial diver inspecting a ship's fouled hull by hand",
    },
    enquiry: "Underwater Survey & Inspection",
  },
  {
    title: "Underwater Surveys",
    heading: "Underwater Survey",
    path: "/underwater-survey",
    crumb: "Underwater survey",
    text: "Make informed maintenance decisions with detailed underwater surveys and condition assessments. Our survey capabilities support UWILD requirements and applicable vessel classification inspections.",
    short: "Condition assessments supporting UWILD and class inspections.",
    image: {
      src: "/assets/shared/photos/hull-inspection.jpg",
      width: 1280,
      height: 720,
      alt: "Two divers surveying a ship's hull with a camera and lights",
    },
    enquiry: "Underwater Survey & Inspection",
  },
  {
    title: "Underwater Hull Cleaning",
    heading: "Underwater Hull Cleaning Services in Singapore",
    path: "/underwater-hull-cleaning",
    crumb: "Underwater hull cleaning",
    text: "Restore hull performance with effective underwater cleaning and marine growth removal solutions. Our hull cleaning services help reduce hydrodynamic resistance, improve fuel efficiency, and support environmental sustainability.",
    short: "Marine growth removal to restore hull performance.",
    image: {
      src: "/assets/shared/photos/fouling-1600.webp",
      width: 1600,
      height: 900,
      alt: "Diver in a dive helmet working on a surface covered in marine growth",
    },
    enquiry: "Underwater Maintenance",
    // The UAE page covers hull cleaning across the UAE ports; the hull cleaning page is Singapore's.
    links: [
      { label: "Underwater Hull Cleaning UAE", href: "/underwater-services-uae" },
      { label: "Underwater Hull Cleaning Singapore", href: "/underwater-hull-cleaning" },
    ],
  },
  {
    title: "ROV Services",
    heading: "ROV Hull Inspection Services",
    path: "/rov-hull-inspection-services",
    crumb: "ROV services",
    text: "Access challenging underwater environments with remotely operated vehicle inspection solutions. Our ROV capabilities support visual surveys and underwater assessments of vessel hulls and submerged structures",
    short: "Remotely operated vehicle surveys of hulls and submerged structures.",
    image: {
      src: "/assets/shared/services/rov.jpg",
      width: 496,
      height: 744,
      alt: "Diver guiding a remotely operated vehicle over the seabed",
    },
    enquiry: "Underwater Survey & Inspection",
  },
];

/** Id of the service's slide in the homepage Services section (the menu's service links scroll there). */
export const serviceAnchor = (service: UnderwaterService) => service.path.slice(1);

export const serviceByPath = (path: string) => {
  const service = UNDERWATER_SERVICES.find((s) => s.path === path);
  if (!service) throw new Error(`No service at ${path}`);
  return service;
};
