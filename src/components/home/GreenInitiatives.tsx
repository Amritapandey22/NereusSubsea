// NEREUS GREEN & DECARBONIZATION INITIATIVES: the copy across the top, then the photos as a horizontal coverflow:
// the chosen photo faces the viewer, its neighbours stand turned away on either side; arrows, dots, a swipe or a
// click on a neighbour change it (scripts/coverflow.js). Without JavaScript the photos are a swipeable row. Add the
// Green Dive Boat photos to SHOTS once they are supplied.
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
          <div>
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
        </div>
      </div>
      <div className="cover" id="greenCover" role="region" aria-roledescription="carousel" aria-label="Green initiative photos">
        <ul className="cover__track">
          {SHOTS.map((shot, i) => (
            <li key={shot.caption} className="cover__item" aria-label={`${i + 1} of ${SHOTS.length}: ${shot.caption}`}>
              <figure className="cover__frame">
                <img
                  src={shot.src}
                  srcSet={shot.srcSet}
                  sizes="(max-width: 700px) 80vw, 760px"
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <figcaption className="cover__caption">{shot.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="cover__nav">
          <button className="voices__arrow" type="button" data-cover-step="-1" aria-label="Previous photo">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <div className="cover__dots" aria-hidden="true">
            {SHOTS.map((shot) => (
              <i key={shot.caption} />
            ))}
          </div>
          <button className="voices__arrow" type="button" data-cover-step="1" aria-label="Next photo">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
