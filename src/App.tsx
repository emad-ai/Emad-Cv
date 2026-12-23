import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { InterestsCertificatesSection } from './components/InterestsCertificatesSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { CVModal } from './components/CVModal';
import type { Language } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'عماد عبدالحافظ الأديب | مهندس حاسوب وتحكم'
        : 'Emad Abdulhafeez Al-Adeep | Computer & Control Engineer';
  }, [lang]);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1628]">
      <Navbar lang={lang} onToggleLanguage={handleToggleLanguage} />

      <main className="flex-1">
        <HeroSection lang={lang} onOpenCvModal={() => setCvModalOpen(true)} />
        <AboutEducationSection lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsSection lang={lang} />
        <InterestsCertificatesSection lang={lang} />
        <ContactFooterSection lang={lang} />
      </main>

      {cvModalOpen && (
        <CVModal lang={lang} onClose={() => setCvModalOpen(false)} />
      )}
    </div>
  );
}
