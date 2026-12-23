/** Custom illustration: a sunrise of concentric arcs over a network of devices. */
export function HeroArt({ className }: { className?: string }) {
  const nodes: [number, number][] = [
    [70, 330], [150, 290], [240, 340], [330, 300], [410, 345], [200, 250], [300, 235],
  ];
  const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 3]];
  return (
    <svg viewBox="0 0 480 420" className={className} role="img" aria-label="">
      <g fill="none" strokeLinecap="round">
        {[60, 100, 140, 180].map((r, i) => (
          <path
            key={r}
            d={`M ${240 - r} 220 a ${r} ${r} 0 0 1 ${r * 2} 0`}
            strokeWidth={i === 0 ? 5 : 2}
            className="stroke-gold"
            opacity={1 - i * 0.22}
          />
        ))}
        {[-60, -30, 0, 30, 60].map((deg) => (
          <line
            key={deg}
            x1="240" y1="14" x2="240" y2="30"
            transform={`rotate(${deg} 240 220)`}
            strokeWidth="3"
            className="stroke-gold"
            opacity="0.7"
          />
        ))}
        <line x1="20" y1="220" x2="460" y2="220" strokeWidth="2" className="stroke-primary" />
        {links.map(([a, b]) => {
          const p = nodes[a];
          const q = nodes[b];
          if (!p || !q) return null;
          return <line key={`${a}-${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} strokeWidth="1.5" className="stroke-navy-muted" opacity="0.5" />;
        })}
      </g>
      <circle cx="240" cy="220" r="26" className="fill-gold" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 22} y={y - 15} width="44" height="30" rx="5" className="fill-navy stroke-primary" strokeWidth="2" />
          <rect x={x - 14} y={y - 8} width="28" height="3" rx="1.5" className="fill-primary" />
          <rect x={x - 14} y={y} width="16" height="3" rx="1.5" className="fill-navy-muted" opacity="0.6" />
          <circle cx={x + 14} cy={y + 7} r="2.5" className="fill-gold" />
        </g>
      ))}
      <g className="fill-none stroke-gold" strokeWidth="1.5" opacity="0.5">
        <path d="M40 60l14 14-14 14-14-14z" />
        <path d="M430 90l10 10-10 10-10-10z" />
        <path d="M400 30l7 7-7 7-7-7z" />
      </g>
    </svg>
  );
}
