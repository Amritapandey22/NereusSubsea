// OCEAN: fixed, click-through depth layer — sunlight caustics near the top, drifting particles, edge darkness that
// grows with depth, cursor ripples (scripts/site.js, scripts/ocean.js).
export default function OceanLayer() {
  return (
    <div className="ocean" aria-hidden="true">
      <div className="ocean__light" />
      <canvas className="ocean__snow" id="oceanSnow" />
      <div className="ocean__dark" />
    </div>
  );
}
