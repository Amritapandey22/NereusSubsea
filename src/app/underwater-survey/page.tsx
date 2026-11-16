import ServicePlaceholder from "@/components/inner/ServicePlaceholder";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { placeholderMetadata, placeholderSchema } from "@/lib/service-placeholder";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

// Placeholder until the page's content is supplied.
const TITLE = "Underwater Survey";
const PATH = "/underwater-survey";

export const metadata = placeholderMetadata(TITLE, PATH);

export default function UnderwaterSurveyPage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <ServicePlaceholder title={TITLE} crumb="Underwater survey" service="Underwater Survey & Inspection" />
      </main>
      <JsonLd data={placeholderSchema(TITLE, PATH, "Underwater survey")} />
    </SiteShell>
  );
}
