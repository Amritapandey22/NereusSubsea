import type { Metadata } from "next";
import type { FaqItem, ServicePageContent } from "@/content/service-pages";
import { serviceByPath } from "@/content/services";
import { pageSchema } from "./site";

// Metadata and structured data for the full service pages (components/service-page/ServicePage).

export function serviceMetadata(page: ServicePageContent): Metadata {
  const { heading } = serviceByPath(page.path);
  return {
    title: `${heading} | Nereus Subsea`,
    description: page.description,
    alternates: { canonical: page.path },
  };
}

/** Service + breadcrumb, and FAQPage data that mirrors the questions shown on the page. */
export function serviceSchema(page: ServicePageContent) {
  const { title, heading, crumb } = serviceByPath(page.path);
  return [
    ...pageSchema({
      path: page.path,
      crumb,
      schema: {
        "@type": "Service",
        name: heading,
        serviceType: title,
        areaServed: ["Singapore", "Greece", "United Arab Emirates"],
      },
    }),
    faqSchema(page.faq.items),
  ];
}

export const faqSchema = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
