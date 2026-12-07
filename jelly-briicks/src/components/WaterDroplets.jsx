const DROP_PATH = 'M6 0.75C6 0.75 1.5 5.95 1.5 9C1.5 11.49 3.51 13.5 6 13.5C8.49 13.5 10.5 11.49 10.5 9C10.5 5.95 6 0.75 6 0.75Z';

function DropletIcon({ className = 'w-2.5 h-3', style, filled = true }) {
  return (
    <svg
      viewBox="0 0 12 15"
      fill="none"
      aria-hidden="true"
      style={style}
      className={`shrink-0 pointer-events-none select-none ${className}`}
    >
      <path
        d={DROP_PATH}
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M4.2 8.8C4.2 10 4.9 10.9 5.9 11.2"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Subtle decorative and gently animated water-droplet cluster placed around
 * "Normal Water Curing" / "Normal Open Water Curing" highlights.
 */
export function WaterCuringHighlight({ children, compact = false, className = '' }) {
  return (
    <span
      className={`relative inline-flex items-center gap-1.5 ${
        compact
          ? 'text-sky-300/95'
          : 'px-2 py-0.5 rounded-full bg-sky-400/[0.08] border border-sky-400/20 text-sky-200'
      } ${className}`}
    >
      <span className="inline-flex items-center gap-0.5 text-sky-400" aria-hidden="true">
        <DropletIcon className="w-2.5 h-3 animate-water-float" />
        {!compact && (
          <DropletIcon
            className="w-1.5 h-2 -mt-2 text-sky-300/80 animate-water-cascade"
            style={{ animationDelay: '0.6s' }}
          />
        )}
      </span>
      <span>{children}</span>
      <span className="inline-flex items-center gap-0.5 text-sky-400" aria-hidden="true">
        {!compact && (
          <DropletIcon
            className="w-1.5 h-2 mb-1.5 text-sky-300/85 animate-water-float"
            style={{ animationDelay: '1.1s' }}
          />
        )}
        <DropletIcon
          className="w-2 h-2.5 text-sky-400/85 animate-water-cascade"
          style={{ animationDelay: '0.3s' }}
        />
      </span>
    </span>
  );
}

/**
 * Ambient water droplets accent for Sustainability / Craftsmanship cards.
 */
export function WaterDropletsCluster({ className = '' }) {
  const drops = [
    { size: 'w-3 h-3.5', pos: 'top-0 right-0', anim: 'animate-water-float', delay: '0s', opacity: 'text-sky-400/75' },
    { size: 'w-2 h-2.5', pos: 'top-3 right-5', anim: 'animate-water-cascade', delay: '0.7s', opacity: 'text-sky-300/65' },
    { size: 'w-2 h-2.5', pos: 'top-5 right-1', anim: 'animate-water-float', delay: '1.4s', opacity: 'text-cyan-300/60' },
  ];

  return (
    <span className={`relative inline-block w-8 h-8 pointer-events-none select-none ${className}`} aria-hidden="true">
      {drops.map((d, i) => (
        <DropletIcon
          key={i}
          className={`absolute ${d.pos} ${d.size} ${d.opacity} ${d.anim}`}
          style={{ animationDelay: d.delay }}
        />
      ))}
    </span>
  );
}
