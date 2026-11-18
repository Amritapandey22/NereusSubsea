import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import AboutLinks from "@/components/purpose/AboutLinks";
import CoreValues from "@/components/purpose/CoreValues";
import NotABroker from "@/components/purpose/NotABroker";
import PurposeHero from "@/components/purpose/PurposeHero";
import VisionMission from "@/components/purpose/VisionMission";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/inner.css";
import "@/styles/purpose.css";

export const metadata: Metadata = {
  title: "Our Purpose & Core Values | Nereus Subsea",
  description:
    "Vision, mission and core values of Nereus Subsea — a physical underwater service provider, not a broker. Your Performance is our Business.",
  alternates: { canonical: "/our-purpose" },
};

const schema = pageSchema({
  path: "/our-purpose",
  crumb: "Our purpose & core values",
  schema: { "@type": "AboutPage", name: "Our Purpose" },
});

export default function OurPurposePage() {
  return (
    // No background ambience on this page; the footer's waves stay.
    <SiteShell script="purpose" ocean={false}>
      <main id="main">
        <PurposeHero />
        <VisionMission />
        <NotABroker />
        <CoreValues />
        <AboutLinks />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
