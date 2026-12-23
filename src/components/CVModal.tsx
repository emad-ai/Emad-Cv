import { useEffect, useState, type MouseEvent } from 'react';
import { AlertCircle, Download, FileText, X } from 'lucide-react';
import { PERSONAL_INFO, UI_TEXT, type Language } from '../data/portfolioData';
import { downloadVerifiedPdf } from '../utils/downloadCv';

interface CVModalProps {
  lang: Language;
  onClose: () => void;
}

type CvLang = 'en' | 'ar';

export function CVModal({ lang, onClose }: CVModalProps) {
  const [downloading, setDownloading] = useState<CvLang | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleDownload = async (
    e: MouseEvent<HTMLAnchorElement>,
    cvLang: CvLang
  ) => {
    e.preventDefault();
    setErrorMsg(null);
    setDownloading(cvLang);

    const result = await downloadVerifiedPdf(
      PERSONAL_INFO.cvPaths[cvLang],
      PERSONAL_INFO.cvFileNames[cvLang]
    );

    setDownloading(null);

    if (!result.ok) {
      setErrorMsg(
        lang === 'ar'
          ? 'لم يرجع الخادم ملف PDF صالحاً (%PDF-). إذا كنت داخل معاينة AI Studio، فقد يعترض وسيط المعاينة التحميل بصفحة HTML. جرّب فتح رابط التطبيق مباشرة في تبويب مستقل أو بعد النشر على GitHub Pages.'
          : 'The server did not return a valid PDF binary (%PDF-). Inside the AI Studio preview iframe, the hosting proxy may return HTML instead of the static file. Open the app in a standalone tab or download after deploying to GitHub Pages.'
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070F1C]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white text-[#0B1628] shadow-2xl border border-slate-200 overflow-hidden animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <h3 id="cv-modal-title" className="text-lg font-bold text-[#0B1628]">
            {UI_TEXT.cvSection.heading[lang]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_TEXT.projects.modal.close[lang]}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-[#0B1628] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-3">
            {/* English CV direct download */}
            <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0B1628] text-[#D4AF37] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0B1628]">
                    {UI_TEXT.cvSection.enCardTitle[lang]}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {UI_TEXT.cvSection.enCardDesc[lang]}
                  </p>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.cvPaths.en}
                download={PERSONAL_INFO.cvFileNames.en}
                onClick={(e) => handleDownload(e, 'en')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0B1628] text-white text-sm font-semibold hover:bg-[#17365D] transition-colors"
              >
                <Download className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span className="dir-ltr">
                  {downloading === 'en'
                    ? lang === 'ar'
                      ? 'جارٍ التحقق والتحميل...'
                      : 'Verifying PDF...'
                    : UI_TEXT.cvSection.enDownloadBtn[lang]}
                </span>
              </a>
            </div>

            {/* Arabic CV direct download */}
            <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#17365D] text-[#D4AF37] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0B1628]">
                    {UI_TEXT.cvSection.arCardTitle[lang]}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {UI_TEXT.cvSection.arCardDesc[lang]}
                  </p>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.cvPaths.ar}
                download={PERSONAL_INFO.cvFileNames.ar}
                onClick={(e) => handleDownload(e, 'ar')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#D4AF37] text-[#0B1628] text-sm font-bold hover:bg-[#E6C75E] transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {downloading === 'ar'
                    ? lang === 'ar'
                      ? 'جارٍ التحقق والتحميل...'
                      : 'Verifying PDF...'
                    : UI_TEXT.cvSection.arDownloadBtn[lang]}
                </span>
              </a>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-[#D4AF37]/50 bg-[#FDF9EC] p-3.5 flex items-start gap-2.5 text-xs text-slate-800 leading-relaxed"
            >
              <AlertCircle
                className="w-4 h-4 text-[#9C7A14] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {UI_TEXT.projects.modal.close[lang]}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
