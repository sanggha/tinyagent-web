import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Australian Association of Peptide Research home">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <circle cx="20" cy="20" r="19" fill={light ? "#ffffff" : "#0e6b72"} />
        <g stroke={light ? "#0e6b72" : "#ffffff"} strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M11 26 L17 14 L23 26 L29 14" />
        </g>
        <g fill="#e0a83a">
          <circle cx="11" cy="26" r="2.6" />
          <circle cx="17" cy="14" r="2.6" />
          <circle cx="23" cy="26" r="2.6" />
          <circle cx="29" cy="14" r="2.6" />
        </g>
      </svg>
      <span className="leading-tight">
        <span className={`block font-display text-[1.05rem] font-semibold ${light ? "text-white" : "text-ink"}`}>AAPR</span>
        <span className={`hidden sm:block text-[0.68rem] tracking-wide ${light ? "text-white/70" : "text-muted"}`}>
          Australian Association of Peptide Research
        </span>
      </span>
    </Link>
  );
}
