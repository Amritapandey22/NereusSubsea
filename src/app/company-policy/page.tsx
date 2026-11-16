import type { Metadata } from "next";
import PolicySections, { PolicyIndex } from "@/components/company-policy/PolicySections";
import InnerHero from "@/components/inner/InnerHero";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

export const metadata: Metadata = {
  title: "Company Policy | Nereus Subsea",
  description:
    "Nereus Subsea company policies: Health, Safety & Environment (Target Zero), Quality, Code of Business Conduct & Ethics, and Confidential Information Protection.",
  alternates: { canonical: "/company-policy" },
};

const schema = pageSchema({
  path: "/company-policy",
  crumb: "Company policy",
  schema: { "@type": "WebPage", name: "Company Policy" },
});

export default function CompanyPolicyPage() {
  return (
    <SiteShell script="service" ocean={false}>
      <main id="main">
        <InnerHero title="Company Policy" crumbs={[{ label: "Company policy" }]} short />
        <PolicyIndex />
        <PolicySections />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
