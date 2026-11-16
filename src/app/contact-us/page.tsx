import type { Metadata } from "next";
import { ContactClosing, ContactMain } from "@/components/contact/ContactSections";
import InnerHero from "@/components/inner/InnerHero";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

export const metadata: Metadata = {
  title: "Contact Us | Nereus Subsea",
  description:
    "Contact Nereus Subsea in the UAE, Singapore and Greece. Send an enquiry for underwater inspection, cleaning, repair, ROV services or biofouling management. Available 24/7.",
  alternates: { canonical: "/contact-us" },
};

const schema = pageSchema({
  path: "/contact-us",
  crumb: "Contact us",
  schema: { "@type": "ContactPage", name: "Contact Us" },
});

export default function ContactUsPage() {
  return (
    <SiteShell script="service">
      <main id="main">
        <InnerHero title="Contact Us" crumbs={[{ label: "Contact us" }]} short />
        <ContactMain />
        <ContactClosing />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
