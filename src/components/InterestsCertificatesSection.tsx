import { useEffect, useState } from 'react';
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Image as ImageIcon,
  Info,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  UI_TEXT,
  type CertificateItem,
  type Language,
} from '../data/portfolioData';
import { InfoTile } from './InfoTile';
import { InfoModal } from './InfoModal';

interface InterestsCertificatesSectionProps {
  lang: Language;
}

export function InterestsCertificatesSection({
  lang,
}: InterestsCertificatesSectionProps) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [activeScanIndex, setActiveScanIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openCertificate = (cert: CertificateItem) => {
    const preferredIdx = cert.scans.findIndex((s) => s.key === lang);
    setActiveScanIndex(preferredIdx >= 0 ? preferredIdx : 0);
    setIsLightboxOpen(false);
    setSelectedCert(cert);
  };

  const closeCertificate = () => {
    setIsLightboxOpen(false);
    setSelectedCert(null);
  };

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isLightboxOpen]);

  const activeScan =
    selectedCert && selectedCert.scans[activeScanIndex]
      ? selectedCert.scans[activeScanIndex]
      : selectedCert?.scans[0];

  const isActiveImageFailed = activeScan ? Boolean(failedImages[activeScan.src]) : false;

  return (
    <section
      id="certificates"
      className="py-6 sm:py-8 bg-[#F4F6F9] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-4 w-1 bg-[#D4AF37] rounded-full" aria-hidden="true" />
          <h2 className="text-base sm:text-xl font-bold tracking-tight text-[#0B1628]">
            {UI_TEXT.certificates.heading[lang]}
          </h2>
        </div>

        {/* Compact Certificate Tiles: 3 columns */}
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {CERTIFICATES.map((cert) => (
            <InfoTile
              key={cert.id}
              icon={<Award className="w-5 h-5" aria-hidden="true" />}
              title={cert.title[lang]}
              onClick={() => openCertificate(cert)}
              clampLines={3}
              compact
            />
          ))}
        </div>
      </div>

      {/* Certificate Detail Modal */}
      {selectedCert && activeScan && (
        <InfoModal
          lang={lang}
          icon={<Award className="w-5 h-5" aria-hidden="true" />}
          title={selectedCert.title[lang]}
          subtitle={selectedCert.credentialType?.[lang]}
          onClose={closeCertificate}
          size="xl"
          wrapTitle
          disableEscape={isLightboxOpen}
        >
          <div className="space-y-4">
            {/* Dual-scan switcher (e.g., Arabic / English copy for Yemen Telecom) */}
            {selectedCert.scans.length > 1 && (
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label={selectedCert.title[lang]}
              >
                {selectedCert.scans.map((scan, idx) => {
                  const isActive = idx === activeScanIndex;
                  return (
                    <button
                      key={scan.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveScanIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0B1628] text-[#D4AF37] border-[#0B1628]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#D4AF37]/70 hover:text-[#0B1628]'
                      }`}
                    >
                      {scan.label[lang]}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Certificate Image Frame */}
            <div className="relative rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden">
              {!isActiveImageFailed ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label={UI_TEXT.certificates.viewFullSize[lang]}
                    className="group relative block w-full p-2 sm:p-3 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#17365D]"
                  >
                    <img
                      src={activeScan.src}
                      alt={activeScan.alt[lang]}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [activeScan.src]: true,
                        }))
                      }
                      className="w-full max-h-[56vh] object-contain mx-auto rounded-lg bg-white"
                    />
                  </button>
                  <div className="flex items-center justify-end px-3 py-2 border-t border-slate-200/80 bg-white">
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17365D] hover:text-[#0B1628] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{UI_TEXT.certificates.viewFullSize[lang]}</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="aspect-[16/10] flex flex-col items-center justify-center gap-2.5 p-6 blueprint-grid-light">
                  <div className="w-12 h-12 rounded-full bg-[#0B1628] text-[#D4AF37] flex items-center justify-center">
                    <ImageIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 text-center">
                    {UI_TEXT.certificates.imageUnavailableLabel[lang]}
                  </p>
                </div>
              )}
            </div>

            {/* Verified Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#F4F6F9] border border-slate-200/80 p-3 flex items-start gap-2.5 sm:col-span-2">
                <Building2
                  className="w-4 h-4 text-[#17365D] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {UI_TEXT.certificates.issuerLabel[lang]}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#0B1628] mt-0.5 leading-snug">
                    {selectedCert.issuer[lang]}
                  </p>
                </div>
              </div>

              {selectedCert.dateLabel && (
                <div className="rounded-xl bg-[#F4F6F9] border border-slate-200/80 p-3 flex items-start gap-2.5">
                  <Calendar
                    className="w-4 h-4 text-[#17365D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {selectedCert.dateMetaTitle
                        ? selectedCert.dateMetaTitle[lang]
                        : UI_TEXT.certificates.dateLabel[lang]}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0B1628] mt-0.5 leading-snug">
                      {selectedCert.dateLabel[lang]}
                    </p>
                  </div>
                </div>
              )}

              {selectedCert.gradeOrDuration && (
                <div className="rounded-xl bg-[#F4F6F9] border border-slate-200/80 p-3 flex items-start gap-2.5">
                  <GraduationCap
                    className="w-4 h-4 text-[#17365D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {UI_TEXT.certificates.gradeLabel[lang]}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0B1628] mt-0.5 leading-snug">
                      {selectedCert.gradeOrDuration[lang]}
                    </p>
                  </div>
                </div>
              )}

              {selectedCert.verificationCode && (
                <div className="rounded-xl bg-[#F4F6F9] border border-slate-200/80 p-3 flex items-start gap-2.5 sm:col-span-2">
                  <ShieldCheck
                    className="w-4 h-4 text-[#17365D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {UI_TEXT.certificates.verificationLabel[lang]}
                    </p>
                    <p
                      className="text-xs sm:text-sm font-mono font-semibold text-[#0B1628] mt-0.5"
                      dir="ltr"
                    >
                      {selectedCert.verificationCode}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Verified Topics / Modules */}
            {selectedCert.topics && selectedCert.topics[lang].length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                {selectedCert.topicsHeading && (
                  <h4 className="text-xs sm:text-sm font-bold text-[#0B1628] mb-2.5">
                    {selectedCert.topicsHeading[lang]}
                  </h4>
                )}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {selectedCert.topics[lang].map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Honest factual note (e.g., Alison SAMPLE preview watermark) */}
            {selectedCert.note && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 flex items-start gap-2 text-xs text-amber-900">
                <Info
                  className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">{selectedCert.note[lang]}</p>
              </div>
            )}
          </div>
        </InfoModal>
      )}

      {/* In-App Fullscreen Lightbox */}
      {isLightboxOpen && selectedCert && activeScan && !isActiveImageFailed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title[lang]}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-3 sm:p-6 bg-[#050A14]/95 backdrop-blur-sm"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label={UI_TEXT.certificates.closeFullSize[lang]}
            className="absolute top-3 end-3 sm:top-5 sm:end-5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <img
            src={activeScan.src}
            alt={activeScan.alt[lang]}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[86vh] w-auto h-auto object-contain rounded-lg shadow-2xl bg-white"
          />

          <p className="mt-3 text-xs sm:text-sm text-white/90 font-medium text-center px-4">
            {selectedCert.title[lang]}
            {selectedCert.scans.length > 1 ? ` — ${activeScan.label[lang]}` : ''}
          </p>
        </div>
      )}
    </section>
  );
}
