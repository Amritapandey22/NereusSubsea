import ServicePlaceholder from "@/components/inner/ServicePlaceholder";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { placeholderMetadata, placeholderSchema } from "@/lib/service-placeholder";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

// Placeholder until the page's content is supplied.
const TITLE = "Underwater Ship Repair";
const PATH = "/underwater-ship-repair";

export const metadata = placeholderMetadata(TITLE, PATH);

export default function UnderwaterShipRepairPage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <ServicePlaceholder title={TITLE} crumb="Underwater ship repair" service="Underwater Repair" />
      </main>
      <JsonLd data={placeholderSchema(TITLE, PATH, "Underwater ship repair")} />
    </SiteShell>
  );
}
