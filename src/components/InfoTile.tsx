import type { ReactNode } from 'react';

interface InfoTileProps {
  icon: ReactNode;
  title: string;
  onClick: () => void;
  ariaLabel?: string;
  clampLines?: 2 | 3;
  compact?: boolean;
}

export function InfoTile({
  icon,
  title,
  onClick,
  ariaLabel,
  clampLines = 2,
  compact = false,
}: InfoTileProps) {
  const clampClass = clampLines === 3 ? 'line-clamp-3' : 'line-clamp-2';

  const buttonClasses = compact
    ? 'group w-full min-h-[82px] sm:min-h-[104px] px-1.5 sm:px-3 py-2.5 sm:py-3.5 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center gap-1.5 sm:gap-2 text-center overflow-hidden cursor-pointer compact-card hover:border-[#D4AF37]/70 hover:bg-[#FDFCF7] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17365D]'
    : 'group w-full min-h-[94px] sm:min-h-[104px] px-2.5 py-3.5 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center gap-2 text-center overflow-hidden cursor-pointer compact-card hover:border-[#D4AF37]/70 hover:bg-[#FDFCF7] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17365D]';

  const iconBoxClasses = compact
    ? 'w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#0B1628] text-[#D4AF37] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#17365D] [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5'
    : 'w-10 h-10 rounded-lg bg-[#0B1628] text-[#D4AF37] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#17365D]';

  const titleClasses = compact
    ? `w-full text-[10.5px] sm:text-[13px] font-bold text-[#0B1628] leading-tight sm:leading-snug break-words hyphens-auto ${clampClass}`
    : `w-full text-xs sm:text-[13px] font-bold text-[#0B1628] leading-snug break-words ${clampClass}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || title}
      className={buttonClasses}
    >
      <span className={iconBoxClasses}>{icon}</span>
      <span className={titleClasses}>{title}</span>
    </button>
  );
}
