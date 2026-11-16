// ABOUT US links: the live page's sidebar menu, as a row of links
export default function AboutLinks() {
  return (
    <section data-dive="" className="pg-about" aria-labelledby="aboutLinksTitle">
      <div className="wrap">
        <h2 id="aboutLinksTitle" className="pg-about__title">
          About Us
        </h2>
        <ul className="pg-about__links">
          <li>
            <a href="https://www.nereussubsea.com/our-story" target="_blank" rel="noopener">
              Our story<i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a href="/our-purpose" aria-current="page">
              Our purpose &amp; core values<i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a href="/company-policy">
              Company Policy<i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a href="https://www.nereussubsea.com/" target="_blank" rel="noopener">
              Corporate social responsibility<i aria-hidden="true">→</i>
            </a>
          </li>
          <li>
            <a href="/#certifications">
              Our Certification<i aria-hidden="true">→</i>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
