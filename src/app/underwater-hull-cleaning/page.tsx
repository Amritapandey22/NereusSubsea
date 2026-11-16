import type { Metadata } from "next";
import Advantages from "@/components/hull-cleaning/Advantages";
import ClosingCta from "@/components/hull-cleaning/ClosingCta";
import Environment from "@/components/hull-cleaning/Environment";
import Faq from "@/components/hull-cleaning/Faq";
import HullHero from "@/components/hull-cleaning/HullHero";
import Methods from "@/components/hull-cleaning/Methods";
import OtherServices from "@/components/hull-cleaning/OtherServices";
import ProfessionalServices from "@/components/hull-cleaning/ProfessionalServices";
import WhyClean from "@/components/hull-cleaning/WhyClean";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import { faqSchema } from "./faq-schema";

export const metadata: Metadata = {
  title: "Underwater Hull Cleaning Services in Singapore | Nereus Subsea",
  description:
    "Professional underwater hull cleaning in Singapore: removal of marine growth, biofouling and deposits from vessel hulls and selected underwater components, planned around vessel condition and coating.",
  alternates: { canonical: "/underwater-hull-cleaning" },
};

const schema = pageSchema({
  path: "/underwater-hull-cleaning",
  crumb: "Underwater hull cleaning",
  schema: {
    "@type": "Service",
    name: "Underwater Hull Cleaning",
    serviceType: "Underwater hull cleaning",
    areaServed: "Singapore",
  },
});

export default function UnderwaterHullCleaningPage() {
  return (
    // The page ends on its "Contact Us" call to action, so the footer is left out.
    <SiteShell script="service" footer={false}>
      <main id="main">
        <HullHero />
        <WhyClean />
        <Methods />
        <ProfessionalServices />
        <Advantages />
        <Environment />
        <Faq />
        <OtherServices />
        <ClosingCta />
        <JsonLd data={faqSchema} />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
