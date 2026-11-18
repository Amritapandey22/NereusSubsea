import ServicePage from "@/components/service-page/ServicePage";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { servicePage } from "@/content/service-pages";
import { serviceMetadata, serviceSchema } from "@/lib/service-page";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

// Copy lives in content/service-pages; the layout is shared with the other full service pages.
const page = servicePage("/underwater-maintenance");

export const metadata = serviceMetadata(page);

export default function UnderwaterMaintenancePage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <ServicePage page={page} />
      </main>
      <JsonLd data={serviceSchema(page)} />
    </SiteShell>
  );
}
