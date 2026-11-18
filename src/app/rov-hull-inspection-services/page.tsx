import ServicePlaceholder from "@/components/inner/ServicePlaceholder";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { serviceByPath } from "@/content/services";
import { placeholderMetadata, placeholderSchema } from "@/lib/service-placeholder";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

// Placeholder until the page's content is supplied (title, photo and description come from content/services.ts).
const PATH = "/rov-hull-inspection-services";
const { heading, crumb } = serviceByPath(PATH);

export const metadata = placeholderMetadata(heading, PATH);

export default function RovHullInspectionServicesPage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <ServicePlaceholder path={PATH} />
      </main>
      <JsonLd data={placeholderSchema(heading, PATH, crumb)} />
    </SiteShell>
  );
}
