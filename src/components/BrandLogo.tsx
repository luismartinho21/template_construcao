export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3 group">
      <svg
        viewBox="0 0 64 64"
        className={`${compact ? 'h-10 w-10' : 'h-12 w-12'} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        fill="none"
      >
        <defs>
          <linearGradient id="verticeBrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="55%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#verticeBrandGrad)" />
        {/* Arquitetura minimalista em V / Cobertura */}
        <path
          d="M16 38L32 18L48 38"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 45L32 33L41 45"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <circle cx="32" cy="45" r="2.6" fill="#FFFFFF" />
      </svg>

      <div className="flex flex-col">
        <span className="font-display text-sm font-extrabold tracking-wider text-white sm:text-base leading-none">
          VÉRTICE OBRA
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F472B6]">
          Engenharia &amp; Construção
        </span>
      </div>
    </div>
  );
}
