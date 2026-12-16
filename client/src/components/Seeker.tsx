// A small round hiker with a flashlight, looking for the page that isn't there (404).
// Pure SVG + CSS keyframes in global.css (.seeker*); the motion stops under prefers-reduced-motion.
export default function Seeker({ className = '' }: { className?: string }) {
  return (
    <svg className={`seeker ${className}`} viewBox="0 0 240 200" aria-hidden="true">
      <defs>
        <linearGradient id="seeker-beam" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ffd59a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd59a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* the trail: a few footprints fading out behind */}
      <g className="seeker__steps">
        <ellipse cx="22" cy="178" rx="5" ry="2.4" />
        <ellipse cx="40" cy="182" rx="5" ry="2.4" />
        <ellipse cx="56" cy="176" rx="5" ry="2.4" />
      </g>
      <ellipse className="seeker__shadow" cx="102" cy="176" rx="40" ry="6" />

      <g className="seeker__bob">
        {/* arm, flashlight and its beam swing together */}
        <g className="seeker__sweep">
          <path className="seeker__beam" d="M166 122 L238 92 L238 166 L166 132 Z" />
          <path className="seeker__line" d="M128 140 Q142 140 150 131" fill="none" />
          <rect className="seeker__torch" x="146" y="121" width="22" height="12" rx="4" transform="rotate(-6 157 127)" />
          <rect className="seeker__torch-head" x="163" y="119" width="6" height="16" rx="2" transform="rotate(-6 166 127)" />
        </g>

        {/* backpack */}
        <rect className="seeker__pack" x="58" y="114" width="18" height="38" rx="7" />
        <path className="seeker__line" d="M64 122 h8" fill="none" />

        {/* body */}
        <ellipse className="seeker__body" cx="102" cy="132" rx="36" ry="38" />
        <ellipse className="seeker__foot" cx="88" cy="169" rx="9" ry="5" />
        <ellipse className="seeker__foot" cx="116" cy="169" rx="9" ry="5" />

        {/* beanie */}
        <path className="seeker__hat" d="M68 118 C66 84 138 84 136 118 Z" />
        <rect className="seeker__hat-brim" x="64" y="112" width="76" height="11" rx="5.5" />
        <circle className="seeker__hat" cx="102" cy="88" r="7" />

        {/* face: eyes follow the beam and blink now and then */}
        <g className="seeker__look">
          <g className="seeker__blink">
            <circle className="seeker__eye" cx="93" cy="136" r="3.6" />
            <circle className="seeker__eye" cx="115" cy="136" r="3.6" />
          </g>
        </g>
        <ellipse className="seeker__blush" cx="84" cy="146" rx="5" ry="3" />
        <ellipse className="seeker__blush" cx="124" cy="146" rx="5" ry="3" />
        <ellipse className="seeker__mouth" cx="105" cy="151" rx="2.6" ry="3" />
      </g>

      <text className="seeker__ask" x="132" y="80">?</text>
    </svg>
  );
}
