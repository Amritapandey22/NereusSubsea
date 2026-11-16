// CLOSING CTA: light rays and rising bubbles behind the panel; the heading rolls in letter by letter like a wave and
// then floats (service.js)
export default function ClosingCta() {
  return (
    <section data-dive="" className="svc-cta" aria-labelledby="ctaTitle">
      <div className="wrap">
        <div className="svc-cta__panel">
          <div className="svc-cta__fx hero__bubbles" aria-hidden="true">
            <i style={{ "--x": "10%", "--s": "6px", "--d": "0s", "--t": "8s" }} />
            <i style={{ "--x": "24%", "--s": "10px", "--d": "2s", "--t": "10s" }} />
            <i style={{ "--x": "41%", "--s": "5px", "--d": "4s", "--t": "7s" }} />
            <i style={{ "--x": "63%", "--s": "8px", "--d": "1s", "--t": "9s" }} />
            <i style={{ "--x": "78%", "--s": "12px", "--d": "3s", "--t": "11s" }} />
            <i style={{ "--x": "90%", "--s": "5px", "--d": "5s", "--t": "7s" }} />
          </div>
          <h2 id="ctaTitle">Need Professional Underwater Hull Cleaning in Singapore?</h2>
          <p>
            Planning underwater hull cleaning for your vessel in Singapore? Share your vessel details, current location
            and the areas requiring attention with Nereus Subsea. Our team will discuss the service scope and
            operational requirements with you.
          </p>
          <a className="btn" href="/#contact" data-enquire="" data-service="Underwater Maintenance">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
