import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import {
  PortCoverage,
  ServicesOffered,
  ShipAgencyCta,
  ShipAgencyHero,
  WhyChooseAgency,
} from "@/components/ship-agency/ShipAgencySections";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

export const metadata: Metadata = {
  title: "Ship Agency Services in UAE & Oman | Nereus Subsea",
  description:
    "End-to-end ship agency services across UAE and Oman ports: port call management, customs and immigration clearance, crew change, bunkering, ship supply and 24/7 support.",
  alternates: { canonical: "/ship-agency-services" },
};

const schema = pageSchema({
  path: "/ship-agency-services",
  crumb: "Ship agency services",
  schema: {
    "@type": "Service",
    name: "Ship Agency Services",
    serviceType: "Ship agency",
    areaServed: ["United Arab Emirates", "Oman"],
  },
});

export default function ShipAgencyServicesPage() {
  return (
    // Like the other service pages, this one ends on its "Contact Us" panel, so the footer is left out.
    <SiteShell script="service" footer={false}>
      <main id="main">
        <ShipAgencyHero />
        <ServicesOffered />
        <WhyChooseAgency />
        <PortCoverage />
        <ShipAgencyCta />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
