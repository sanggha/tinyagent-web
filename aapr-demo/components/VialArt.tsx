/** Original illustrated vial used as product imagery. Tinted per product. */
export default function VialArt({
  hue,
  label,
  className = "",
}: {
  hue: number;
  label: string;
  className?: string;
}) {
  const id = `g${hue}-${label.replace(/[^a-z0-9]/gi, "").slice(0, 8)}`;
  const short = label.length > 14 ? label.slice(0, 13) + "…" : label;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`${label} vial`}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor={`hsl(${hue} 70% 96%)`} />
          <stop offset="100%" stopColor={`hsl(${hue} 45% 88%)`} />
        </radialGradient>
        <linearGradient id={`${id}-glass`} x1="0" x2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#f1f5f9" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" x2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 60% 38%)`} />
          <stop offset="50%" stopColor={`hsl(${hue} 65% 52%)`} />
          <stop offset="100%" stopColor={`hsl(${hue} 60% 32%)`} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${id}-bg)`} />
      <ellipse cx="100" cy="172" rx="42" ry="7" fill={`hsl(${hue} 30% 60%)`} opacity="0.35" />
      {/* body */}
      <rect x="68" y="62" width="64" height="108" rx="10" fill={`url(#${id}-glass)`} stroke="#94a3b8" strokeWidth="1.2" />
      {/* powder */}
      <path d="M70 150 Q100 140 130 150 L130 160 Q130 168 122 168 L78 168 Q70 168 70 160 Z" fill={`hsl(${hue} 30% 94%)`} />
      {/* highlight */}
      <rect x="74" y="66" width="6" height="96" rx="3" fill="#ffffff" opacity="0.7" />
      {/* label */}
      <rect x="68" y="92" width="64" height="44" fill="#ffffff" stroke="#e2e8f0" />
      <rect x="68" y="92" width="64" height="7" fill={`hsl(${hue} 60% 45%)`} />
      <text x="100" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f172a" fontFamily="system-ui, sans-serif">
        {short}
      </text>
      <text x="100" y="127" textAnchor="middle" fontSize="5.5" fill="#64748b" fontFamily="system-ui, sans-serif" letterSpacing="0.3">
        RESEARCH USE
      </text>
      {/* neck + cap */}
      <rect x="80" y="52" width="40" height="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
      <rect x="76" y="32" width="48" height="22" rx="4" fill={`url(#${id}-cap)`} />
    </svg>
  );
}
