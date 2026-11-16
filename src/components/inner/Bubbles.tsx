// Rising bubbles behind a closing panel (decorative).
export default function Bubbles() {
  return (
    <div className="svc-cta__fx hero__bubbles" aria-hidden="true">
      <i style={{ "--x": "10%", "--s": "6px", "--d": "0s", "--t": "8s" }} />
      <i style={{ "--x": "24%", "--s": "10px", "--d": "2s", "--t": "10s" }} />
      <i style={{ "--x": "41%", "--s": "5px", "--d": "4s", "--t": "7s" }} />
      <i style={{ "--x": "63%", "--s": "8px", "--d": "1s", "--t": "9s" }} />
      <i style={{ "--x": "78%", "--s": "12px", "--d": "3s", "--t": "11s" }} />
      <i style={{ "--x": "90%", "--s": "5px", "--d": "5s", "--t": "7s" }} />
    </div>
  );
}
