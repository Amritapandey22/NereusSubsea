// Water ripple used on the Services photos while one service hands off to the next (motion.js).
export default function WaterRippleFilter() {
  return (
    <svg className="sr-only" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="waterRipple" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence id="waterRippleNoise" type="fractalNoise" baseFrequency="0.005 0.014" numOctaves="2" seed="4" />
        <feDisplacementMap id="waterRippleMap" in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
