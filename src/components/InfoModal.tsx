import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { UI_TEXT, type Language } from '../data/portfolioData';

interface InfoModalProps {
  lang: Language;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onClose: () => void;
  size?: 'md' | 'xl';
  wrapTitle?: boolean;
  disableEscape?: boolean;
  children: ReactNode;
}

export function InfoModal({
  lang,
  icon,
  title,
  subtitle,
  onClose,
  size = 'md',
  wrapTitle = false,
  disableEscape = false,
  children,
}: InfoModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !disableEscape) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, disableEscape]);

  const widthClass = size === 'xl' ? 'max-w-2xl' : 'max-w-lg';
  const titleClass = wrapTitle
    ? 'text-base sm:text-lg font-bold text-[#0B1628] leading-snug'
    : 'text-base sm:text-lg font-bold text-[#0B1628] leading-snug truncate';
  const subtitleClass = wrapTitle
    ? 'text-xs text-[#17365D] font-medium mt-0.5'
    : 'text-xs text-[#17365D] font-medium truncate';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070F1C]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`w-full ${widthClass} max-h-[88vh] overflow-y-auto rounded-2xl bg-white text-[#0B1628] shadow-2xl border border-slate-200 animate-modal-enter`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#0B1628] text-[#D4AF37] flex items-center justify-center shrink-0">
              {icon}
            </span>
            <div className="min-w-0">
              <h3 id="info-modal-title" className={titleClass}>
                {title}
              </h3>
              {subtitle && <p className={subtitleClass}>{subtitle}</p>}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI_TEXT.projects.modal.close[lang]}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-[#0B1628] hover:bg-slate-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17365D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 text-sm text-slate-700">{children}</div>

        <div className="px-5 py-3.5 border-t border-slate-100 bg-[#F4F6F9] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-5 py-2 min-h-[38px] rounded-lg bg-[#0B1628] text-white text-xs sm:text-sm font-semibold hover:bg-[#17365D] transition-colors cursor-pointer"
          >
            {UI_TEXT.projects.modal.close[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
