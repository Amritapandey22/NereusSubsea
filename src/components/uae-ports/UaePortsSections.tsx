import InnerHero from "@/components/inner/InnerHero";

// UNDERWATER SERVICES ACROSS UAE PORTS: hero with the intro, one card per port (they rise in as they scroll into
// view), then the reasons and the closing call to action. Wording is the client's.
const PORTS = [
  {
    title: "Fujairah Port: Expert Underwater Maintenance and Hull Cleaning",
    text: "At Fujairah Port, Nereus Subsea offers comprehensive underwater services, including hull cleaning, propeller polishing, underwater welding, and detailed inspections. Our experienced divers operate with precision, ensuring your vessel's integrity and performance are maintained efficiently. Utilizing high-definition underwater CCTV systems and eco-friendly cleaning technologies, we provide reliable solutions that meet international standards, minimizing downtime and enhancing operational efficiency.",
  },
  {
    title: "Jebel Ali Port: Comprehensive Underwater Repairs and Inspections",
    text: "In Jebel Ali Port, Nereus Subsea delivers a full range of underwater services such as hull cleaning, propeller maintenance, underwater welding, and thorough inspections. Our team ensures rapid response times and adherence to safety protocols, keeping your vessel in optimal condition. With state-of-the-art equipment and certified divers, we address all underwater maintenance needs, supporting seamless port operations.",
  },
  {
    title: "Sharjah Port: Reliable Underwater Surveys and Maintenance",
    text: "Nereus Subsea provides dependable underwater services in Sharjah Port, including hull cleaning, propeller polishing, underwater repairs, and comprehensive inspections. Our skilled divers utilize advanced techniques to ensure your vessel meets performance and safety standards. We focus on delivering efficient solutions that minimize operational disruptions, maintaining your vessel's readiness and compliance.",
  },
  {
    title: "Port Khalid: Specialized Underwater Inspections and Hull Cleaning",
    text: "At Port Khalid, Nereus Subsea offers specialized underwater services such as detailed inspections, hull cleaning, propeller maintenance, and underwater repairs. Our team employs high-definition CCTV systems to conduct thorough assessments, ensuring accurate diagnostics and effective maintenance. We prioritize safety and efficiency, providing services that enhance your vessel's performance and longevity.",
  },
  {
    title: "Port Rashid: Advanced Underwater Maintenance and Repairs",
    text: "Nereus Subsea delivers advanced underwater services in Port Rashid, including hull cleaning, propeller polishing, underwater welding, and comprehensive inspections. Our certified divers operate under strict safety protocols, utilizing cutting-edge equipment to perform precise maintenance tasks. We ensure your vessel remains compliant and operational, reducing downtime and enhancing efficiency.",
  },
  {
    title: "Ras Al Khaimah Port: Efficient Underwater Services and Hull Cleaning",
    text: "In Ras Al Khaimah Port, Nereus Subsea provides efficient underwater services such as hull cleaning, propeller maintenance, underwater repairs, and detailed inspections. Our experienced divers use eco-friendly cleaning methods and advanced tools to maintain your vessel's condition. We focus on delivering timely and effective solutions that support uninterrupted port operations.",
  },
  {
    title: "Khor Fakkan Port: Comprehensive Underwater Inspections and Maintenance",
    text: "Nereus Subsea offers comprehensive underwater services in Khor Fakkan Port, including hull cleaning, propeller polishing, underwater welding, and thorough inspections. Our team ensures rapid response and adherence to safety standards, maintaining your vessel's performance and compliance. Utilizing state-of-the-art equipment, we provide reliable maintenance solutions tailored to your vessel's needs.",
  },
  {
    title: "Dubai Ports: Integrated Underwater Services Across All Locations",
    text: "Across all Dubai ports, including Jebel Ali and Port Rashid, Nereus Subsea delivers integrated underwater services such as hull cleaning, propeller maintenance, underwater repairs, and detailed inspections. Our certified divers operate with precision, ensuring your vessel's integrity and performance are upheld. We provide timely and efficient solutions that support seamless port operations and compliance.",
  },
];

const REASONS = [
  "Certified and Experienced Divers",
  "24/7 Availability and Rapid Response",
  "Advanced Equipment and Eco-Friendly Techniques",
  "Comprehensive Underwater Maintenance and Repairs",
  "High-Definition CCTV Inspections and Reporting",
  "Compliance with International Safety Standards",
];

export function UaePortsHero() {
  return (
    <InnerHero
      title="Comprehensive Underwater Services Across UAE Ports"
      crumbs={[{ label: "Services", href: "/#services" }, { label: "UAE ports" }]}
    >
      <div className="svc-hero__copy">
        <p className="rm__lead">
          Nereus Subsea provides expert underwater services across all major UAE ports, ensuring vessels maintain
          optimal performance and compliance without the need for dry docking. Our certified commercial divers
          specialize in underwater repairs, maintenance, inspections, surveys, and hull cleaning, utilizing advanced
          equipment and eco-friendly techniques. We proudly serve the following ports: Fujairah, Jebel Ali, Sharjah,
          Port Khalid, Port Rashid, Ras Al Khaimah, Khor Fakkan, and Dubai.
        </p>
      </div>
    </InnerHero>
  );
}

export function PortList() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--why" aria-label="Underwater services by port">
      <div className="wrap">
        <div className="port-cards" data-stagger="">
          {PORTS.map(({ title, text }, i) => (
            <article key={title} className="svc-method port-card">
              <span className="svc-adv__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUae() {
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--methods" aria-labelledby="whyUaeTitle">
      <div className="wrap">
        <div className="svc-narrow svc-narrow--center">
          <h2 id="whyUaeTitle" data-split="">
            Why Choose Nereus Subsea for Underwater Services in the UAE?
          </h2>
        </div>
        <ul className="tick-list" data-stagger="">
          {REASONS.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
        <div className="svc-narrow svc-narrow--center inner-close">
          <p className="svc-intro">
            Ensure your vessel's optimal performance and compliance with Nereus Subsea's professional underwater
            services across the UAE. Contact us today to schedule your service at any of the major UAE ports.
          </p>
          <a className="btn" href="/contact-us" data-enquire="">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
