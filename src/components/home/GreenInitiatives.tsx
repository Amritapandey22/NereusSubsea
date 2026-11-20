// NEREUS GREEN & DECARBONIZATION INITIATIVES: copy that stays in view on the left while the photos scroll past on
// the right; each photo is unveiled as it enters the viewport (motion.js, greenReveal). Add the Green Dive Boat
// photos to SHOTS once they are supplied.
type Shot = { src: string; srcSet: string; width: number; height: number; alt: string; caption: string };

const SHOTS: Shot[] = [
  {
    src: "/assets/home/green-initiatives/truck-side-900.webp",
    srcSet: "/assets/home/green-initiatives/truck-side-900.webp 900w, /assets/home/green-initiatives/truck-side-1600.webp 1600w",
    width: 1600,
    height: 1131,
    alt: "The Nereus Green Truck, side view, in Nereus Subsea livery",
    caption: "Nereus Green Truck",
  },
  {
    src: "/assets/home/green-initiatives/truck-control-panel-900.webp",
    srcSet: "/assets/home/green-initiatives/truck-control-panel-900.webp 900w, /assets/home/green-initiatives/truck-control-panel-1600.webp 1600w",
    width: 1600,
    height: 898,
    alt: "Dive control panel with monitors fitted inside the Nereus Green Truck",
    caption: "Inside the Nereus Green Truck",
  },
  {
    src: "/assets/home/green-initiatives/truck-rear-900.webp",
    srcSet: "/assets/home/green-initiatives/truck-rear-900.webp 900w, /assets/home/green-initiatives/truck-rear-1600.webp 1600w",
    width: 1600,
    height: 1131,
    alt: "Rear doors of the Nereus Green Truck listing its underwater services",
    caption: "Nereus Green Truck, rear",
  },
];

export default function GreenInitiatives() {
  return (
    <section data-dive="" className="green" id="green" aria-labelledby="greenTitle">
      <div className="wrap green__inner">
          <div className="green__text">
            <h2 id="greenTitle" data-split="">
              Driving Greener Marine Operations Through Sustainable Initiatives.
            </h2>
            <p className="green__lead" data-lines="">
              At Nereus Subsea, our commitment to a greener maritime industry is reflected in initiatives such as the
              Nereus Green Dive Boat and Nereus Green Truck. These initiatives represent our focus on environmentally
              conscious marine operations, responsible service delivery, and supporting a more sustainable future.
            </p>
            <ul className="green__tags">
              <li>Nereus Green Dive Boat</li>
              <li>Nereus Green Truck</li>
            </ul>
          </div>
          <ul className="green__shots">
            {SHOTS.map((shot) => (
              <li key={shot.caption} className="green__shot">
                <figure className="green__frame">
                  <img
                    src={shot.src}
                    srcSet={shot.srcSet}
                    sizes="(max-width: 900px) 100vw, 50vw"
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <p className="green__caption">{shot.caption}</p>
              </li>
            ))}
          </ul>
      </div>
    </section>
  );
}
