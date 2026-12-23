import { useState, type MouseEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO, UI_TEXT, type Language } from '../data/portfolioData';
import { downloadVerifiedPdf } from '../utils/downloadCv';

interface ContactFooterSectionProps {
  lang: Language;
}

export function ContactFooterSection({ lang }: ContactFooterSectionProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [downloadingCv, setDownloadingCv] = useState<'en' | 'ar' | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);

  const handleCopy = async (
    e: MouseEvent<HTMLButtonElement>,
    value: string,
    field: 'phone' | 'email'
  ) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCvDownload = async (
    e: MouseEvent<HTMLAnchorElement>,
    cvLang: 'en' | 'ar'
  ) => {
    e.preventDefault();
    setCvError(null);
    setDownloadingCv(cvLang);

    const result = await downloadVerifiedPdf(
      PERSONAL_INFO.cvPaths[cvLang],
      PERSONAL_INFO.cvFileNames[cvLang]
    );

    setDownloadingCv(null);

    if (!result.ok) {
      setCvError(
        lang === 'ar'
          ? 'لم يرجع الخادم ملف PDF صالحاً (%PDF-). داخل معاينة AI Studio قد يعيد وسيط المعاينة صفحة HTML بدلاً من الملف الثابت؛ سيعمل التحميل مباشرة بعد فتح الموقع خارج الإطار أو نشره على GitHub Pages.'
          : 'The server did not return a valid PDF binary (%PDF-). Inside the AI Studio preview iframe, the proxy may return HTML instead of the static file. Direct download works properly in a standalone tab and on GitHub Pages.'
      );
    }
  };

  const tileBase =
    'group w-full h-full min-h-[84px] sm:min-h-[104px] px-1.5 sm:px-3 py-2.5 sm:py-3.5 rounded-xl bg-[#F4F6F9] border border-slate-200 flex flex-col items-center justify-center gap-1 sm:gap-1.5 text-center overflow-hidden compact-card hover:border-[#D4AF37]/70 hover:bg-[#FDFCF7] transition-all';

  return (
    <>
      <section id="contact" className="py-6 sm:py-8 bg-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 space-y-3">
          {/* Header */}
          <div className="flex items-center gap-2">
            <span className="h-4 w-1 bg-[#D4AF37] rounded-full" aria-hidden="true" />
            <h2 className="text-base sm:text-xl font-bold tracking-tight text-[#0B1628]">
              {UI_TEXT.contact.heading[lang]}
            </h2>
          </div>

          {cvError && (
            <div
              role="alert"
              className="rounded-xl border border-[#D4AF37]/50 bg-[#FDF9EC] p-3.5 flex items-start gap-2.5 text-xs text-slate-800 leading-relaxed"
            >
              <AlertCircle
                className="w-4 h-4 text-[#9C7A14] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{cvError}</span>
            </div>
          )}

          {/* 4-Column Grid (8 tiles = 2 exact rows of 4): 6 Contact Tiles + 2 CV PDF Downloads */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
            {/* 1. Phone Tile */}
            <div className="relative">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                aria-label={`${UI_TEXT.contact.phoneLabel[lang]}: ${PERSONAL_INFO.phoneDisplay}`}
                className={tileBase}
              >
                <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#0B1628] text-[#D4AF37] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[10.5px] sm:text-xs font-bold text-[#0B1628] leading-tight">
                  {UI_TEXT.contact.phoneLabel[lang]}
                </span>
                <span className="hidden sm:block dir-ltr text-[10px] font-mono tabular-nums text-slate-500 truncate max-w-full">
                  {PERSONAL_INFO.phone}
                </span>
              </a>
              <button
                type="button"
                onClick={(e) => handleCopy(e, PERSONAL_INFO.phone, 'phone')}
                aria-label={`${UI_TEXT.contact.copyLabel[lang]} ${UI_TEXT.contact.phoneLabel[lang]}`}
                className="absolute top-1 end-1 sm:top-1.5 sm:end-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-[#0B1628] hover:bg-white transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#17365D]" aria-hidden="true" />
                ) : (
                  <Copy className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* 2. WhatsApp Tile */}
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={tileBase}
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#D4AF37] text-[#0B1628] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[10.5px] sm:text-xs font-bold text-[#0B1628] leading-tight">
                {UI_TEXT.contact.whatsappLabel[lang]}
              </span>
              <span className="hidden sm:block text-[10px] text-slate-500 truncate max-w-full">
                {UI_TEXT.contact.whatsappAction[lang]}
              </span>
            </a>

            {/* 3. Email Tile */}
            <div className="relative">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label={`${UI_TEXT.contact.emailLabel[lang]}: ${PERSONAL_INFO.email}`}
                className={tileBase}
              >
                <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#17365D] text-[#D4AF37] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[10.5px] sm:text-xs font-bold text-[#0B1628] leading-tight">
                  {UI_TEXT.contact.emailLabel[lang]}
                </span>
                <span className="hidden sm:block dir-ltr text-[10px] text-slate-500 truncate max-w-full">
                  emadaladeep775
                </span>
              </a>
              <button
                type="button"
                onClick={(e) => handleCopy(e, PERSONAL_INFO.email, 'email')}
                aria-label={`${UI_TEXT.contact.copyLabel[lang]} ${UI_TEXT.contact.emailLabel[lang]}`}
                className="absolute top-1 end-1 sm:top-1.5 sm:end-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-[#0B1628] hover:bg-white transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#17365D]" aria-hidden="true" />
                ) : (
                  <Copy className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* 4. GitHub Tile */}
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={tileBase}
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#0B1628] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Github className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[10.5px] sm:text-xs font-bold text-[#0B1628] leading-tight">
                GitHub
              </span>
              <span className="hidden sm:block dir-ltr text-[10px] text-slate-500 truncate max-w-full">
                emad-ai
              </span>
            </a>

            {/* 5. LinkedIn Tile */}
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={tileBase}
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#17365D] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[10.5px] sm:text-xs font-bold text-[#0B1628] leading-tight">
                LinkedIn
              </span>
              <span className="hidden sm:block dir-ltr text-[10px] text-slate-500 truncate max-w-full">
                aladecpemad
              </span>
            </a>

            {/* 6. Location Tile */}
            <div className="w-full h-full min-h-[84px] sm:min-h-[104px] px-1.5 sm:px-3 py-2.5 sm:py-3.5 rounded-xl bg-[#F4F6F9] border border-slate-200 flex flex-col items-center justify-center gap-1 sm:gap-1.5 text-center overflow-hidden">
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white border border-slate-200 text-[#17365D] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[10.5px] sm:text-xs font-bold text-[#0B1628] leading-tight">
                {UI_TEXT.contact.locationLabel[lang]}
              </span>
              <span className="hidden sm:block text-[10px] text-slate-500 truncate max-w-full">
                {PERSONAL_INFO.location[lang]}
              </span>
            </div>

            {/* 7. English CV PDF Download Tile */}
            <a
              href={PERSONAL_INFO.cvPaths.en}
              download={PERSONAL_INFO.cvFileNames.en}
              onClick={(e) => handleCvDownload(e, 'en')}
              aria-label={UI_TEXT.cvSection.enDownloadBtn[lang]}
              className="group w-full h-full min-h-[84px] sm:min-h-[104px] px-1.5 sm:px-3 py-2.5 sm:py-3.5 rounded-xl bg-[#0B1628] text-white border border-[#0B1628] flex flex-col items-center justify-center gap-1 sm:gap-1.5 text-center overflow-hidden compact-card hover:bg-[#17365D] hover:border-[#D4AF37]/70 transition-all"
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white/10 text-[#D4AF37] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Download className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[10.5px] sm:text-xs font-bold text-white leading-tight">
                {downloadingCv === 'en'
                  ? lang === 'ar'
                    ? 'تحقق...'
                    : 'Loading...'
                  : lang === 'ar'
                    ? 'السيرة (EN)'
                    : 'CV (EN)'}
              </span>
              <span className="hidden sm:block dir-ltr text-[10px] text-[#D4AF37] font-mono">
                PDF · English
              </span>
            </a>

            {/* 8. Arabic CV PDF Download Tile */}
            <a
              href={PERSONAL_INFO.cvPaths.ar}
              download={PERSONAL_INFO.cvFileNames.ar}
              onClick={(e) => handleCvDownload(e, 'ar')}
              aria-label={UI_TEXT.cvSection.arDownloadBtn[lang]}
              className="group w-full h-full min-h-[84px] sm:min-h-[104px] px-1.5 sm:px-3 py-2.5 sm:py-3.5 rounded-xl bg-[#D4AF37] text-[#0B1628] border border-[#D4AF37] flex flex-col items-center justify-center gap-1 sm:gap-1.5 text-center overflow-hidden compact-card hover:bg-[#E6C75E] transition-all"
            >
              <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#0B1628]/10 text-[#0B1628] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                <Download className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[10.5px] sm:text-xs font-bold text-[#0B1628] leading-tight">
                {downloadingCv === 'ar'
                  ? lang === 'ar'
                    ? 'تحقق...'
                    : 'Loading...'
                  : lang === 'ar'
                    ? 'السيرة (AR)'
                    : 'CV (AR)'}
              </span>
              <span className="hidden sm:block text-[10px] text-[#0B1628]/80 font-medium">
                PDF · العربية
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Compact Footer */}
      <footer className="bg-[#0B1628] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5 text-center sm:text-start">
            <p className="text-sm font-semibold text-white">
              {UI_TEXT.footer.credit[lang]}
            </p>
            <p className="text-xs text-slate-400">{UI_TEXT.footer.role[lang]}</p>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-2">
            <div className="flex items-center gap-4 text-xs text-slate-300">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{UI_TEXT.contact.emailLabel[lang]}</span>
              </a>
            </div>
            <p className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} {PERSONAL_INFO.heroName[lang]}.{' '}
              {UI_TEXT.footer.copyright[lang]}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
