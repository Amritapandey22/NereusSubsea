import type { Metadata } from "next";
import {
  CareersBanner,
  CareersHero,
  CareersIntro,
  CareersMarquee,
  Vacancies,
  WhyUs,
} from "@/components/careers/CareersSections";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

export const metadata: Metadata = {
  title: "Careers | Work With Nereus Subsea",
  description:
    "Careers at Nereus Subsea: technical, office and diver roles with an SME500 award-winning underwater services company. See current vacancies and how to apply.",
  alternates: { canonical: "/careers" },
};

const schema = pageSchema({
  path: "/careers",
  crumb: "Careers",
  schema: { "@type": "WebPage", name: "Careers" },
});

export default function CareersPage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <CareersHero />
        <CareersMarquee />
        <CareersIntro />
        <WhyUs />
        <Vacancies />
        <CareersBanner />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
