// BRANCH DETAILS
export default function Branches() {
  return (
    <section data-dive="" className="offices" id="branches" aria-labelledby="officesTitle">
      <div className="wrap">
        <h2 id="officesTitle" data-split="">
          Three branches. Regional reach.
        </h2>
        <div className="offices__grid">
          <article className="office">
            <span className="office__flag" aria-hidden="true">
              🇦🇪
            </span>
            <h3>UAE</h3>
            <p className="office__region">Arabian Gulf · Gulf of Oman · Red Sea</p>
            <p className="office__ports">
              <strong>Ports covered:</strong> Fujairah, Khorfakkan, Jebel Ali, Port Khalid, DMCC, Port Rashid, Hamriyah
            </p>
            <address>
              FTS Building, Plot 9/A, Office 103,
              <br />
              Inside Port of Fujairah, PO Box 51159,
              <br />
              Fujairah, UAE
            </address>
            <a href="tel:+971507009806">(+971) 507 009 806</a>
          </article>
          <article className="office">
            <span className="office__flag" aria-hidden="true">
              🇸🇬
            </span>
            <h3>Singapore</h3>
            <p className="office__region">Southeast Asia · Far East</p>
            <address>
              7 Soon Lee Street, #03-15 iSpace,
              <br />
              Singapore 627608
            </address>
            <a href="tel:+6569707623">(+65) 6970 7623</a>
          </article>
          <article className="office">
            <span className="office__flag" aria-hidden="true">
              🇬🇷
            </span>
            <h3>Greece</h3>
            <p className="office__region">Greece, Europe & The Americas.</p>
            <address>
              Solomou 16, 16674 Glyfada,
              <br />
              Athens, Greece
            </address>
            <a href="tel:+302109652707">(+30) 210 965 2707</a>
          </article>
        </div>
      </div>
    </section>
  );
}
