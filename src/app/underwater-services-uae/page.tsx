import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { PortMap, UaePortsHero, WhyChooseUae } from "@/components/uae-ports/UaePortsSections";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

export const metadata: Metadata = {
  title: "Underwater Services Across UAE Ports | Nereus Subsea",
  description:
    "Underwater repairs, maintenance, inspections, surveys and hull cleaning by certified divers at Fujairah, Jebel Ali, Sharjah, Port Khalid, Port Rashid, Ras Al Khaimah, Khor Fakkan and Dubai.",
  alternates: { canonical: "/underwater-services-uae" },
};

const schema = pageSchema({
  path: "/underwater-services-uae",
  crumb: "UAE ports",
  schema: {
    "@type": "Service",
    name: "Underwater Services Across UAE Ports",
    serviceType: "Underwater ship maintenance",
    areaServed: "United Arab Emirates",
  },
});

export default function UnderwaterServicesUaePage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <UaePortsHero />
        <PortMap />
        <WhyChooseUae />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
