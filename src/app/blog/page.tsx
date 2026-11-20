import type { Metadata } from "next";
import BlogIndex from "@/components/blog/BlogIndex";
import InnerHero from "@/components/inner/InnerHero";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

export const metadata: Metadata = {
  title: "Blog | Nereus Subsea",
  description:
    "Articles from Nereus Subsea on underwater hull cleaning, inspection and surveys, ship repair and maintenance, plus company news.",
  alternates: { canonical: "/blog" },
};

const schema = pageSchema({ path: "/blog", crumb: "Blog", schema: { "@type": "Blog", name: "Nereus Subsea Blog" } });

export default function BlogPage() {
  return (
    <SiteShell script="service" ocean={false}>
      <main id="main">
        <InnerHero title="From the Dive Log" short>
          <p className="inner-hero__sub">Insights on underwater maintenance, inspection and repair.</p>
        </InnerHero>
        <BlogIndex />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
