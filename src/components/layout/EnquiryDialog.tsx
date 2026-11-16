import EnquiryForm from "./EnquiryForm";

// ENQUIRY: the enquiry form in a dialog; opens with an ink-wash from the clicked button (site.js). Any element with
// data-enquire opens it; data-service on that element preselects the service.
export default function EnquiryDialog() {
  return (
    <dialog className="enquiry" id="enquiry" aria-labelledby="enquiryTitle">
      <div className="enquiry__wash" aria-hidden="true" />
      <div className="enquiry__panel">
        <button className="enquiry__close" type="button" data-close="" aria-label="Close enquiry form">
          <span aria-hidden="true" />
        </button>
        <div className="enquiry__intro">
          <p className="eyebrow">
            <span className="live-dot" />
            Available 24/7
          </p>
          <h2 id="enquiryTitle">Enquire Now</h2>
          <p>Share the vessel, port and ETA — the nearest branch responds with a plan.</p>
          <ul className="enquiry__direct">
            <li>
              <span>Email</span>
              <a href="mailto:enquiry@nereussubsea.com">enquiry@nereussubsea.com</a>
            </li>
            <li>
              <span>UAE</span>
              <a href="tel:+971507009806">(+971) 507009806</a>
            </li>
            <li>
              <span>Singapore</span>
              <a href="tel:+6569707623">(+65) 69707623</a>
            </li>
            <li>
              <span>Greece</span>
              <a href="tel:+302109652707">(+30) 210 965 2707</a>
            </li>
          </ul>
        </div>
        <EnquiryForm prefix="enq" after="close" />
      </div>
    </dialog>
  );
}
