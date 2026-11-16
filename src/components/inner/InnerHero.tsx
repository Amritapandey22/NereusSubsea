import type { ReactNode } from "react";

// HERO for inner pages: deep-water gradient with light rays (page.css), breadcrumbs and a title whose characters
// rise in (scripts/pages/service.js). Children sit under the title: a subtitle, a lead paragraph, buttons.
type Crumb = { label: string; href?: string };
type Props = {
  title: string;
  /** Trail after "Home"; the last one is the current page. */
  crumbs: Crumb[];
  /** Title-only heroes are shorter than ones that carry copy. */
  short?: boolean;
  children?: ReactNode;
};

export default function InnerHero({ title, crumbs, short = false, children }: Props) {
  return (
    <section
      className={`hero hero--page hero--svc inner-hero${short ? " inner-hero--short" : ""}`}
      id="top"
      aria-labelledby="pgTitle"
    >
      <div className="hero__media pg-hero__bg" aria-hidden="true">
        <div className="hero__frame">
          <div className="pg-hero__rays" />
        </div>
      </div>
      <div className="hero__floor" aria-hidden="true" />
      <div className="pg-hero__inner svc-hero__inner">
        <nav className="pg-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {crumbs.map(({ label, href }) => [
            <span key={`${label}-sep`} aria-hidden="true">
              /
            </span>,
            href ? (
              <a key={label} href={href}>
                {label}
              </a>
            ) : (
              <span key={label} aria-current="page">
                {label}
              </span>
            ),
          ])}
        </nav>
        <h1 id="pgTitle" className="pg-hero__title inner-hero__title" data-chars="">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
