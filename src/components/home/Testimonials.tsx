// TESTIMONIALS: pinned horizontal track on desktop (motion.js), swipe row otherwise
export default function Testimonials() {
  return (
    <section data-dive="" className="voices" id="testimonials" aria-labelledby="voicesTitle">
      <div className="voices__stage">
        <header className="voices__head wrap">
          <div>
            <h2 id="voicesTitle" data-split="">
              Trusted by the Maritime Industry.
            </h2>
            <p className="voices__intro">
              Our relationships with vessel owners, ship managers, and maritime professionals are built on service
              reliability, technical expertise, and a commitment to delivering successful underwater operations.
            </p>
          </div>
          <div className="voices__progress" aria-hidden="true">
            <p>
              <span id="voicesIndex">01</span> / 08
            </p>
            <i>
              <b id="voicesBar" />
            </i>
          </div>
        </header>
        <div className="voices__viewport">
          <ul className="voices__track" id="voicesTrack">
            <li className="quote">
              <blockquote>
                <p>
                  We thank Nereus Subsea once again for the underwater cleaning of our vessel Diavolezza in Singapore.
                  The improvement in her speed is remarkable — visible even from satellite! Excellent work by a highly
                  professional team.
                </p>
                <footer>
                  <strong>Capt. Goran Predovan</strong>
                  <span>Operations &amp; Compliance Manager · Suisse–Atlantique</span>
                </footer>
              </blockquote>
            </li>
            <li className="quote">
              <blockquote>
                <p>
                  It was magnificent working with you all. All team members were exceedingly assisting and very prompt
                  in reporting / updating. … Finally, job was done in wee amount of time …
                </p>
                <footer>
                  <strong>Captain Sudipta Mukherjee</strong>
                  <span>Head of Operations · Eurobulk (Far East) Ltd Inc</span>
                </footer>
              </blockquote>
            </li>
            <li className="quote">
              <blockquote>
                <p>
                  The underwater service for MV Aqua Pearl was arranged on short notice, and Nereus Subsea really came
                  through. … They handled everything smoothly, making the process easy and stress-free.
                </p>
                <footer>
                  <strong>Binshad Basheer</strong>
                  <span>Service Manager · Sea Safe Marine</span>
                </footer>
              </blockquote>
            </li>
            <li className="quote">
              <blockquote>
                <p>
                  We sincerely appreciate the excellent job carried out by your team and the cost efficiency delivered.
                  Please extend our gratitude to the front-line teams, including the divers and associated personnel.
                </p>
                <footer>
                  <strong>Harpreet Lehal</strong>
                  <span>Senior Technical Superintendent · Bernhard Schulte Shipmanagement, Singapore</span>
                </footer>
              </blockquote>
            </li>
            <li className="quote">
              <blockquote>
                <p>
                  Nereus Subsea did an excellent job for us. They clearly understood what we needed, kept us updated
                  throughout, and made sure everything was done safely and with good quality. The whole project went
                  smoothly and even better than we expected.
                </p>
                <footer>
                  <strong>Captain Mihail Cristea</strong>
                  <span>Master · Hafnia Expedite</span>
                </footer>
              </blockquote>
            </li>
            <li className="quote">
              <blockquote>
                <p>
                  We are very satisfied with the quality of works, professionalism and prompt response to all enquires.
                  Nereus combines high quality standards at good price and work hard to meet client’s needs.
                </p>
                <footer>
                  <strong>Manos Lignos</strong>
                  <span>Repairs Dept. · Dynacom Tankers Management, Greece</span>
                </footer>
              </blockquote>
            </li>
            <li className="quote">
              <blockquote>
                <p>
                  From our experience, Nereus Subsea responds promptly, very helpful and extremely reliable company. We
                  have no hesitation to recommend them to other shipping companies for diving jobs.
                </p>
                <footer>
                  <strong>Aydın Karahan</strong>
                  <span>Technical Dept. · Pasifik Ship Management, Turkey</span>
                </footer>
              </blockquote>
            </li>
            <li className="quote">
              <blockquote>
                <p>
                  Nereus Subsea has been my preferred diving company since 2019. They maintain competitive pricing and
                  consistently offer professional underwater services that exceed industry standards. Apart from good
                  safety standards they are punctual.
                </p>
                <footer>
                  <strong>Capt. Abhay Charan</strong>
                  <span>Managing Director · Aaudaz Maritime, Singapore</span>
                </footer>
              </blockquote>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
