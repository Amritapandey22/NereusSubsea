// Site-wide constants and the structured data (JSON-LD) every inner page carries.
export const SITE_URL = "https://www.nereussubsea.com";

type PageSchema = {
  /** Path without a trailing slash, e.g. "/our-purpose". */
  path: string;
  /** Label for this page in the breadcrumb trail. */
  crumb: string;
  /** The page's own schema.org type and fields, e.g. { "@type": "Service", name: "…" }. */
  schema: Record<string, unknown>;
};

export function pageSchema({ path, crumb, schema }: PageSchema) {
  const url = `${SITE_URL}${path}`;
  return [
    {
      "@context": "https://schema.org",
      ...schema,
      url,
      about: { "@type": "Organization", name: "Nereus Subsea", url: `${SITE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: crumb, item: url },
      ],
    },
  ];
}
