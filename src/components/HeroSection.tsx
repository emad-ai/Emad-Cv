import { useState } from 'react';
import {
  Download,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { PERSONAL_INFO, UI_TEXT, type Language } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Language;
  onOpenCvModal: () => void;
}

export function HeroSection({ lang, onOpenCvModal }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative hero-surface text-white overflow-hidden border-b border-white/10"
    >
      <div className="absolute inset-0 blueprint-grid pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-9">
        {/* Compact side-by-side identity row on mobile to minimize hero height */}
        <div className="flex flex-row items-center gap-3.5 sm:gap-7">
          {/* Profile Photo */}
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-1.5 rounded-2xl border border-[#D4AF37]/40 pointer-events-none"
            />
            <div className="relative w-20 h-24 sm:w-32 sm:h-36 rounded-xl sm:rounded-2xl overflow-hidden bg-white border-2 border-[#D4AF37]/55 shadow-lg">
              {!imageFailed ? (
                <img
                  src={PERSONAL_INFO.portraitPath}
                  alt={UI_TEXT.hero.portraitAlt[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-top scale-[1.05]"
                />
              ) : (
                <div className="w-full h-full bg-[#10203A] flex items-center justify-center text-[#D4AF37]">
                  <User className="w-8 h-8" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          {/* Name, Title, Short Headline */}
          <div className="flex-1 min-w-0">
            <p className="text-[11px] sm:text-sm font-semibold text-[#D4AF37] leading-snug">
              {PERSONAL_INFO.title[lang]}
            </p>

            <h1 className="mt-1 text-[clamp(1.35rem,3.4vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-white">
              {PERSONAL_INFO.heroName[lang]}
            </h1>

            <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-snug max-w-xl hidden sm:block">
              {UI_TEXT.hero.shortHeadline[lang]}
            </p>

            {/* Desktop inline actions + social */}
            <div className="hidden sm:flex flex-wrap items-center gap-2.5 mt-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#D4AF37] text-[#0B1628] text-sm font-bold hover:bg-[#E6C75E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_TEXT.hero.viewProjects[lang]}</span>
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-white/25 bg-white/8 text-white text-sm font-semibold hover:bg-white/14 hover:border-[#D4AF37]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <Download className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>{UI_TEXT.hero.downloadCv[lang]}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg border border-white/15 text-slate-200 text-sm font-medium hover:text-[#D4AF37] hover:border-white/30 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_TEXT.hero.contactMe[lang]}</span>
              </a>

              <span className="h-5 w-px bg-white/15 mx-1" aria-hidden="true" />

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-200 hover:text-[#D4AF37] hover:bg-white/10 transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-200 hover:text-[#D4AF37] hover:bg-white/10 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Mobile location inline */}
            <p className="sm:hidden mt-1.5 inline-flex items-center gap-1 text-[11px] text-slate-300">
              <MapPin className="w-3 h-3 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>{PERSONAL_INFO.location[lang]}</span>
            </p>
          </div>
        </div>

        {/* Mobile short headline + full-width compact buttons row */}
        <div className="sm:hidden mt-3 space-y-2.5">
          <p className="text-xs text-slate-300 leading-snug">
            {UI_TEXT.hero.shortHeadline[lang]}
          </p>

          <div className="grid grid-cols-3 gap-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1.5 px-2 py-2 min-h-[40px] rounded-lg bg-[#D4AF37] text-[#0B1628] text-xs font-bold hover:bg-[#E6C75E] transition-colors whitespace-nowrap"
            >
              <FolderGit2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.hero.viewProjects[lang]}</span>
            </a>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center justify-center gap-1.5 px-2 py-2 min-h-[40px] rounded-lg border border-white/25 bg-white/8 text-white text-xs font-semibold hover:bg-white/14 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>{lang === 'ar' ? 'السيرة' : 'CV'}</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 px-2 py-2 min-h-[40px] rounded-lg border border-white/15 text-slate-200 text-xs font-medium hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.hero.contactMe[lang]}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 pt-1 text-xs text-slate-300">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
