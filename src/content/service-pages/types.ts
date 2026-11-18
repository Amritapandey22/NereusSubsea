import type { ServiceImage } from "../services";

// Shape of a full service page (components/service-page/ServicePage). The page's title, breadcrumb and enquiry option
// come from its entry in content/services.ts; everything else is here.

/** A block of copy: the lead is always shown, the rest unfolds under "Read more". */
export type Copy = { lead: string; more?: string[] };

export type Link = { label: string; href: string };

export type ServiceItem = {
  title: string;
  text: string;
  /**
   * The brief's "Explore …" link. Shown only once the page it points to exists on this site (ON_SITE in
   * ServicePage); until then the card has no link.
   */
  explore?: Link;
};

export type Reason = { title: string; text: string };

export type FaqItem = { question: string; answer: string };

export type ServicePageContent = {
  path: string;
  /** Search result description (meta description). */
  description: string;
  hero: Copy;
  services: { title: string; intro: string; image: ServiceImage; items: ServiceItem[] };
  why: { title: string; copy: Copy; reasons: Reason[] };
  afloat: { title: string; copy: Copy; image: ServiceImage };
  faq: { title: string; items: FaqItem[] };
  cta: {
    title: string;
    text: string[];
    /** The first is the main button; any others are outlined. enquire opens the enquiry form instead of navigating. */
    actions: (Link & { enquire?: boolean })[];
  };
};
