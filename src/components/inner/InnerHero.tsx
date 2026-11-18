import type { ReactNode } from "react";

// HERO for inner pages: deep-water gradient with light rays (page.css) and a title whose characters
// rise in (scripts/pages/service.js). Children sit under the title: a subtitle, a lead paragraph, buttons.
type Props = {
  title: string;
  /** Title-only heroes are shorter than ones that carry copy. */
  short?: boolean;
  /** Optional layer behind the light rays (e.g. a slowly zooming photo, rising bubbles). */
  backdrop?: ReactNode;
  children?: ReactNode;
};

export default function InnerHero({ title, short = false, backdrop, children }: Props) {
  return (
    <section
      className={`hero hero--page hero--svc inner-hero${short ? " inner-hero--short" : ""}`}
      id="top"
      aria-labelledby="pgTitle"
    >
      <div className="hero__media pg-hero__bg" aria-hidden="true">
        <div className="hero__frame">
          {backdrop}
          <div className="pg-hero__rays" />
        </div>
      </div>
      <div className="hero__floor" aria-hidden="true" />
      <div className="pg-hero__inner svc-hero__inner">
        <h1 id="pgTitle" className="pg-hero__title inner-hero__title" data-chars="">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
