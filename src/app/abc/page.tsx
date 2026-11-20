import type { Metadata } from "next";
import { preload } from "react-dom";
import TourHero from "@/components/island-tour/TourHero";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { pageSchema } from "@/lib/site";

// Prototype: the island tour hero (the film pauses on each hub until it is explored). Not linked from the site.
export const metadata: Metadata = {
  title: "Island Tour | Nereus Subsea",
  description: "Nereus Subsea hubs in the UAE, Singapore and Greece: an interactive tour.",
  alternates: { canonical: "/abc" },
  robots: { index: false },
};

const schema = pageSchema({
  path: "/abc",
  crumb: "Island tour",
  schema: { "@type": "WebPage", name: "Island Tour" },
});

export default function IslandTourPage() {
  preload("/assets/abc/hero-tour-poster.webp", { as: "image", fetchPriority: "high" });

  return (
    <SiteShell script="island-tour">
      <main id="main">
        <TourHero />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
