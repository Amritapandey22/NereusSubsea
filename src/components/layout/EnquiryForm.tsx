import { ENQUIRY_SERVICES } from "@/lib/enquiry";

// The enquiry form and its "thank you" panel: same fields as the live nereussubsea.com form. Used in the enquiry
// dialog (every page) and inline on the Contact page. scripts/site.js wires every copy through the data-enq-*
// hooks and submits to /api/enquiry, which creates the Lead in Zoho CRM.
type Props = {
  /** Prefix for field ids, so two forms on one page never share an id. */
  prefix: string;
  /** What the button on the thank-you panel does: close the dialog, or bring the form back. */
  after: "close" | "again";
};

export default function EnquiryForm({ prefix, after }: Props) {
  const id = (name: string) => `${prefix}${name}`;
  return (
    <>
      <form className="enquiry__form" data-enq-form="" noValidate>
        <div className="field">
          <label htmlFor={id("Name")}>Name</label>
          <input id={id("Name")} name="fullname" type="text" autoComplete="name" placeholder="Name" required />
        </div>
        <div className="field">
          <label htmlFor={id("Company")}>Company Name</label>
          <input
            id={id("Company")}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company Name"
            required
          />
        </div>
        <div className="field">
          <label htmlFor={id("Phone")}>Phone</label>
          <input id={id("Phone")} name="phone" type="tel" autoComplete="tel" placeholder="Phone" required />
        </div>
        <div className="field">
          <label htmlFor={id("Email")}>Email</label>
          <input id={id("Email")} name="email" type="email" autoComplete="email" placeholder="Email" required />
        </div>
        <div className="field field--wide">
          <label htmlFor={id("Service")}>Select Service</label>
          <select id={id("Service")} name="interest" required defaultValue="">
            <option value="">Select Service</option>
            {ENQUIRY_SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
        <div className="field field--wide">
          <label htmlFor={id("Message")}>Your Requirements</label>
          <textarea id={id("Message")} name="message" rows={4} placeholder="Your Requirements" />
        </div>
        <div className="field field--wide enquiry__captcha">
          <label htmlFor={id("Answer")}>
            Quick check: <span data-enq-sum="">3 + 4</span> =
          </label>
          <input
            id={id("Answer")}
            name="captcha"
            type="text"
            inputMode="numeric"
            placeholder="Answer"
            required
            data-enq-answer=""
          />
          <button type="button" className="enquiry__refresh" data-enq-refresh="">
            Refresh
          </button>
        </div>
        <p className="enquiry__error" role="alert" data-enq-error="" />
        <button className="btn enquiry__submit" type="submit">
          Submit
        </button>
        {/* Left empty by people (never shown); bots that fill every field give themselves away. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      </form>
      <div className="enquiry__done" data-enq-done="" hidden tabIndex={-1}>
        {/* site.js sets these two lines: "sent" when the CRM took the enquiry, or the email hand-off otherwise. */}
        <p className="eyebrow" data-enq-done-label="">
          Enquiry sent
        </p>
        <h3>Thank you — we'll be in touch.</h3>
        <p data-enq-done-note="">Your enquiry has reached our team. The nearest branch will reply with a plan.</p>
        {after === "close" ? (
          <button className="btn btn--ghost" type="button" data-close="">
            Close
          </button>
        ) : (
          <button className="btn btn--ghost" type="button" data-enq-again="">
            Send another enquiry
          </button>
        )}
      </div>
    </>
  );
}
