import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { PERSONAL_INFO, UI_TEXT, type Language } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
}

const NAV_ITEMS = [
  { id: 'home', labelKey: 'home' as const },
  { id: 'about', labelKey: 'about' as const },
  { id: 'skills', labelKey: 'skills' as const },
  { id: 'projects', labelKey: 'projects' as const },
  { id: 'certificates', labelKey: 'certificates' as const },
  { id: 'contact', labelKey: 'contact' as const },
];

export function Navbar({ lang, onToggleLanguage }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1628]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-13 sm:h-14 flex items-center justify-between gap-3">
        <a
          href="#home"
          className="text-base sm:text-lg font-bold tracking-tight text-white hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
        >
          {PERSONAL_INFO.brandName[lang]}
        </a>

        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative py-1 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm ${
                  isActive ? 'text-[#D4AF37]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {UI_TEXT.nav[item.labelKey][lang]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D4AF37] rounded-full transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={UI_TEXT.nav.switchLangAria[lang]}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-md text-xs font-bold text-[#0B1628] bg-[#D4AF37] hover:bg-[#E6C75E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{UI_TEXT.nav.switchLang[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? UI_TEXT.nav.closeMenu[lang] : UI_TEXT.nav.openMenu[lang]}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-200 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          className="md:hidden bg-[#0B1628] border-t border-white/10 px-4 py-2 shadow-xl animate-drawer-drop"
        >
          <div className="grid grid-cols-2 gap-1.5 py-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveId(item.id);
                    setMenuOpen(false);
                  }}
                  className={`px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium flex items-center justify-center transition-colors ${
                    isActive
                      ? 'bg-[#17365D] text-[#D4AF37]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {UI_TEXT.nav[item.labelKey][lang]}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
