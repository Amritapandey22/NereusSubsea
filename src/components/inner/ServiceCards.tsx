import { UNDERWATER_SERVICES } from "@/content/services";

// OTHER UNDERWATER SERVICES: a card for every service except this page's own, linking to its page. Photos arrive with
// the tide and the cards rise in (service.js).
export default function ServiceCards({ current }: { current: string }) {
  const others = UNDERWATER_SERVICES.filter((s) => s.path !== current);
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--others" aria-labelledby="othersTitle">
      <div className="wrap">
        <div className="svc-narrow svc-narrow--center">
          <h2 id="othersTitle" className="svc-h" data-split="">
            Other Underwater Services
          </h2>
          <p className="svc-intro">
            Explore other underwater services provided by Nereus Subsea. Select a service to learn more about its scope
            and applications.
          </p>
        </div>
        <ul className="svc-cards">
          {others.map(({ title, path, short, image }) => (
            <li key={path}>
              <a className="svc-card" href={path}>
                <figure data-tide="">
                  <img
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <strong className="svc-card__title">{title}</strong>
                <p>{short}</p>
                <i aria-hidden="true">→</i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
