import type { ReactNode } from "react";
import DevRefreshGuard from "./DevRefreshGuard";
import EnquiryDialog from "./EnquiryDialog";
import OceanLayer from "./OceanLayer";
import PageScript, { type PageScriptName } from "./PageScript";
import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";
import WaterRippleFilter from "./WaterRippleFilter";

// The chrome every page shares, around the page's own <main>: skip link, top bar + menu drawer, footer, the ocean
// depth layer, the enquiry dialog, and the page's browser script.
type Props = {
  children: ReactNode;
  /** Which behaviour script (scripts/pages/*.js) runs on this page. */
  script: PageScriptName;
  /** The homepage: menu links glide within the page, and the Services water-ripple filter is included. */
  home?: boolean;
  /** Some pages end on their own call to action and leave the footer out. */
  footer?: boolean;
  /** Background ambience: sunlight caustics, drifting particles, edge darkness, cursor ripples. */
  ocean?: boolean;
};

export default function SiteShell({ children, script, home = false, footer = true, ocean = true }: Props) {
  return (
    <DevRefreshGuard>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {/* Without a footer there is no #contact on the page: Contact links go to the homepage footer instead. */}
      <SiteNav home={home} contactHref={footer ? "#contact" : "/#contact"} />
      {children}
      {footer && <SiteFooter />}
      {ocean && <OceanLayer />}
      {home && <WaterRippleFilter />}
      <EnquiryDialog />
      <PageScript name={script} />
    </DevRefreshGuard>
  );
}
