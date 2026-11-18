import type { ServicePageContent } from "./types";
import { UNDERWATER_INSPECTION } from "./underwater-inspection";
import { UNDERWATER_MAINTENANCE } from "./underwater-maintenance";
import { UNDERWATER_SHIP_REPAIR } from "./underwater-ship-repair";

// Service pages with their full content, rendered by components/service-page/ServicePage. Underwater Hull Cleaning
// predates this and keeps its own components (components/hull-cleaning).
const PAGES: ServicePageContent[] = [UNDERWATER_MAINTENANCE, UNDERWATER_SHIP_REPAIR, UNDERWATER_INSPECTION];

export const servicePage = (path: string) => {
  const page = PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`No service page content for ${path}`);
  return page;
};

export type * from "./types";
