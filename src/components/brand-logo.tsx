import Link from 'next/link';

/**
 * Emblema tipográfico/heráldico limpio de Iglesia de Cristo:
 * sello circular fino con cruz clásica sobre escritura abierta, sin brillos ni estrellas.
 */
export function BrandEmblem({
  size = 'md',
  tone = 'light',
}: {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
}) {
  const dims =
    size === 'lg' ? 'w-11 h-11' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const strokePrimary = tone === 'light' ? '#FAF7F1' : '#241A13';
  const strokeAccent = tone === 'light' ? '#D4A366' : '#A46B29';

  return (
    <svg
      viewBox="0 0 40 40"
      className={`${dims} shrink-0`}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="18.25"
        stroke={strokeAccent}
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <circle
        cx="20"
        cy="20"
        r="15"
        stroke={strokePrimary}
        strokeWidth="0.75"
        strokeOpacity="0.28"
      />
      <path
        d="M20 9.5V23.5M14.5 14.5H25.5"
        stroke={strokePrimary}
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      <path
        d="M11.5 27.5C14.2 25.8 17.3 25.8 20 27.4C22.7 25.8 25.8 25.8 28.5 27.5"
        stroke={strokeAccent}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M13.5 30.2C15.8 29 18 29 20 30.2C22 29 24.2 29 26.5 30.2"
        stroke={strokePrimary}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({
  href = '/',
  compact = false,
  size,
  showSubtitle = true,
}: {
  href?: string;
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}) {
  const resolvedSize: 'sm' | 'md' | 'lg' = size ?? (compact ? 'sm' : 'md');

  const titleClasses =
    resolvedSize === 'lg'
      ? 'text-[1.75rem] tracking-[0.02em]'
      : resolvedSize === 'sm'
        ? 'text-[1.28rem] tracking-[0.015em]'
        : 'text-[1.5rem] sm:text-[1.72rem] tracking-[0.02em]';

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 text-left shrink-0"
    >
      <div className="transition-transform duration-300 group-hover:scale-[1.04]">
        <BrandEmblem size={resolvedSize} tone="light" />
      </div>
      <div className="border-l border-[#D4A366]/35 pl-3 leading-none">
        {compact ? (
          <>
            <div
              className={`font-brand-display font-semibold text-[#FAF7F1] leading-[0.95] whitespace-nowrap ${titleClasses}`}
            >
              <span>Iglesia </span>
              <span className="italic font-medium text-[#D4A366]">de</span>
              <span> Cristo</span>
            </div>
            {showSubtitle && (
              <div className="mt-1 text-[8.5px] tracking-[0.2em] uppercase text-[#C9B69A] font-medium">
                Dogma Reformada
              </div>
            )}
          </>
        ) : (
          <div className="flex items-baseline gap-2.5 whitespace-nowrap">
            <div
              className={`font-brand-display font-semibold text-[#FAF7F1] leading-[0.95] ${titleClasses}`}
            >
              <span>Iglesia </span>
              <span className="italic font-medium text-[#D4A366]">de</span>
              <span> Cristo</span>
            </div>
            {showSubtitle && (
              <span className="hidden sm:inline-flex items-center gap-2 text-[10px] sm:text-[10.5px] tracking-[0.18em] uppercase text-[#C9B69A] font-medium translate-y-[1px]">
                <span className="text-[#D4A366]/65" aria-hidden="true">
                  ·
                </span>
                <span>Dogma Reformada</span>
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
