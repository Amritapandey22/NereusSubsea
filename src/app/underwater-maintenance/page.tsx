import ServicePlaceholder from "@/components/inner/ServicePlaceholder";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { placeholderMetadata, placeholderSchema } from "@/lib/service-placeholder";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

// Placeholder until the page's content is supplied.
const TITLE = "Underwater Maintenance";
const PATH = "/underwater-maintenance";

export const metadata = placeholderMetadata(TITLE, PATH);

export default function UnderwaterMaintenancePage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <ServicePlaceholder title={TITLE} crumb="Underwater maintenance" service="Underwater Maintenance" />
      </main>
      <JsonLd data={placeholderSchema(TITLE, PATH, "Underwater maintenance")} />
    </SiteShell>
  );
}
