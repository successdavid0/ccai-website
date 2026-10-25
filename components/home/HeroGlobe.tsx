/**
 * Hero globe slot (PRD 3.3, 5.2). Until T19 builds the R3F scene and its poster
 * image, this renders a lightweight decorative placeholder: a navy sphere with
 * faint graticule lines and gold "commission" arcs leaving one point (Nigeria).
 *
 * When T19 produces /public/images/hero-globe-poster.*, swap the SVG below for
 * a next/image poster (and, on capable tiers, the live canvas via M2). The slot
 * is purely decorative, so it is hidden from assistive technology; the hero's
 * meaning lives in the server-rendered text beside it.
 */
export function HeroGlobe({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full"
        role="presentation"
        focusable="false"
      >
        <defs>
          <radialGradient id="globeBody" cx="38%" cy="34%" r="75%">
            <stop offset="0%" stopColor="#13417a" />
            <stop offset="55%" stopColor="#0b2b58" />
            <stop offset="100%" stopColor="#06142f" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="160" fill="url(#globeBody)" />

        {/* Graticule: a few latitudes and longitudes, kept faint. */}
        <g fill="none" stroke="#e7c98c" strokeOpacity="0.18" strokeWidth="1">
          <circle cx="200" cy="200" r="160" strokeOpacity="0.28" />
          <ellipse cx="200" cy="200" rx="160" ry="54" />
          <ellipse cx="200" cy="200" rx="160" ry="110" />
          <ellipse cx="200" cy="200" rx="54" ry="160" />
          <ellipse cx="200" cy="200" rx="110" ry="160" />
          <line x1="40" y1="200" x2="360" y2="200" />
        </g>

        {/* Commission arcs leaving Nigeria, drawn static (M3 reduced-motion form). */}
        <g fill="none" stroke="#c08a33" strokeWidth="2" strokeLinecap="round">
          <path d="M196 236 C 150 150, 150 120, 120 96" strokeOpacity="0.8" />
          <path d="M196 236 C 250 170, 300 150, 332 150" strokeOpacity="0.7" />
          <path d="M196 236 C 210 150, 250 110, 268 84" strokeOpacity="0.6" />
        </g>

        {/* Origin and arc endpoints. */}
        <circle cx="196" cy="236" r="4.5" fill="#e7c98c" />
        <circle cx="120" cy="96" r="3" fill="#e7c98c" />
        <circle cx="332" cy="150" r="3" fill="#e7c98c" />
        <circle cx="268" cy="84" r="3" fill="#e7c98c" />
      </svg>
    </div>
  );
}
