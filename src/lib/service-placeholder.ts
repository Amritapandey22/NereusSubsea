import type { Metadata } from "next";
import { pageSchema } from "./site";

// Shared settings for service pages that are placeholders until their content arrives (see ServicePlaceholder).
// They stay out of search results until then.
export function placeholderMetadata(title: string, path: string): Metadata {
  return {
    title: `${title} | Nereus Subsea`,
    description: `${title} by Nereus Subsea. Full details coming soon; contact us to discuss your requirement.`,
    alternates: { canonical: path },
    robots: { index: false },
  };
}

export const placeholderSchema = (title: string, path: string, crumb: string) =>
  pageSchema({ path, crumb, schema: { "@type": "Service", name: title, serviceType: title } });
