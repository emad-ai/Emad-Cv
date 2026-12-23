import { useState } from 'react';
import {
  Bot,
  Box,
  BrainCircuit,
  Code2,
  Cog,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  Network,
  Router,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Waves,
  Wind,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  UI_TEXT,
  type Language,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData';
import { InfoTile } from './InfoTile';
import { InfoModal } from './InfoModal';

interface SkillsSectionProps {
  lang: Language;
}

function getCategoryIcon(icon: SkillCategory['icon']) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'box':
      return <Box className={cls} aria-hidden="true" />;
    case 'bot':
      return <Bot className={cls} aria-hidden="true" />;
  }
}

function getSkillIcon(key: SkillItem['iconKey']) {
  const cls = 'w-4 h-4 text-[#17365D] shrink-0';
  switch (key) {
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'router':
      return <Router className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'box':
      return <Box className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'bot':
      return <Bot className={cls} aria-hidden="true" />;
    case 'cog':
      return <Cog className={cls} aria-hidden="true" />;
    case 'waves':
      return <Waves className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | null>(
    null
  );

  return (
    <section
      id="skills"
      className="py-6 sm:py-8 bg-[#F4F6F9] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-4 w-1 bg-[#D4AF37] rounded-full" aria-hidden="true" />
          <h2 className="text-base sm:text-xl font-bold tracking-tight text-[#0B1628]">
            {UI_TEXT.skills.heading[lang]}
          </h2>
        </div>

        {/* Compact Skill Category Tiles: 3 columns */}
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {SKILL_CATEGORIES.map((category) => (
            <InfoTile
              key={category.id}
              icon={getCategoryIcon(category.icon)}
              title={category.title[lang]}
              onClick={() => setSelectedCategory(category)}
              compact
            />
          ))}
        </div>
      </div>

      {/* Skill Category Detail Modal */}
      {selectedCategory && (
        <InfoModal
          lang={lang}
          icon={getCategoryIcon(selectedCategory.icon)}
          title={selectedCategory.title[lang]}
          onClose={() => setSelectedCategory(null)}
        >
          <div className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedCategory.description[lang]}
            </p>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4">
              {selectedCategory.items.map((skill) => (
                <li key={skill.name.en} className="py-3 flex items-start gap-3">
                  <span className="mt-0.5">{getSkillIcon(skill.iconKey)}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0B1628] leading-snug">
                      {skill.name[lang]}
                    </p>
                    {skill.detail && (
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        {skill.detail[lang]}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </InfoModal>
      )}
    </section>
  );
}
