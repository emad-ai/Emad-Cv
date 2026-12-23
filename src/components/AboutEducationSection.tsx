import { useState } from 'react';
import {
  Bot,
  BrainCircuit,
  Cog,
  Compass,
  Eye,
  GraduationCap,
  Languages,
  Network,
  ShieldCheck,
  User,
  Waves,
  Wind,
} from 'lucide-react';
import {
  ENGINEERING_INTERESTS,
  LANGUAGES_LIST,
  PERSONAL_INFO,
  SOFT_SKILLS,
  UI_TEXT,
  type InterestItem,
  type Language,
} from '../data/portfolioData';
import { InfoTile } from './InfoTile';
import { InfoModal } from './InfoModal';

interface AboutEducationSectionProps {
  lang: Language;
}

function getInterestIcon(icon: InterestItem['icon']) {
  const cls = 'w-4 h-4 text-[#17365D] shrink-0';
  switch (icon) {
    case 'bot':
      return <Bot className={cls} aria-hidden="true" />;
    case 'waves':
      return <Waves className={cls} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'cog':
      return <Cog className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
  }
}

type PanelKey = 'about' | 'education' | 'languages_soft' | 'interests';

export function AboutEducationSection({ lang }: AboutEducationSectionProps) {
  const [activePanel, setActivePanel] = useState<PanelKey | null>(null);

  const tiles: { key: PanelKey; title: string; icon: React.ReactNode }[] = [
    {
      key: 'about',
      title: UI_TEXT.about.aboutCardTitle[lang],
      icon: <User className="w-5 h-5" aria-hidden="true" />,
    },
    {
      key: 'education',
      title: UI_TEXT.about.educationCardTitle[lang],
      icon: <GraduationCap className="w-5 h-5" aria-hidden="true" />,
    },
    {
      key: 'languages_soft',
      title: UI_TEXT.about.languagesSoftTitle[lang],
      icon: <Languages className="w-5 h-5" aria-hidden="true" />,
    },
    {
      key: 'interests',
      title: UI_TEXT.about.interestsCardTitle[lang],
      icon: <Compass className="w-5 h-5" aria-hidden="true" />,
    },
  ];

  const activeTile = tiles.find((t) => t.key === activePanel);

  return (
    <section id="about" className="py-6 sm:py-8 bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-4 w-1 bg-[#D4AF37] rounded-full" aria-hidden="true" />
          <h2 className="text-base sm:text-xl font-bold tracking-tight text-[#0B1628]">
            {UI_TEXT.about.heading[lang]}
          </h2>
        </div>

        {/* Compact Tile Grid: 4 columns */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
          {tiles.map((tile) => (
            <InfoTile
              key={tile.key}
              icon={tile.icon}
              title={tile.title}
              onClick={() => setActivePanel(tile.key)}
              compact
              clampLines={3}
            />
          ))}
        </div>
      </div>

      {/* Detail Popup Modal — returns cleanly to exact scroll position on close */}
      {activePanel && activeTile && (
        <InfoModal
          lang={lang}
          icon={activeTile.icon}
          title={activeTile.title}
          subtitle={
            activePanel === 'education'
              ? UI_TEXT.about.educationShortMeta[lang]
              : undefined
          }
          onClose={() => setActivePanel(null)}
        >
          {activePanel === 'about' && (
            <div className="space-y-3 leading-[1.75] text-slate-700">
              <p>{UI_TEXT.about.paragraph1[lang]}</p>
              <p>{UI_TEXT.about.paragraph2[lang]}</p>
              <p className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                <strong className="text-[#0B1628]">
                  {PERSONAL_INFO.fullName[lang]}
                </strong>{' '}
                · {PERSONAL_INFO.location[lang]}
              </p>
            </div>
          )}

          {activePanel === 'education' && (
            <div className="space-y-4">
              <div>
                <p className="text-base font-bold text-[#0B1628] leading-snug">
                  {UI_TEXT.about.degreeTitle[lang]}
                </p>
                <p className="text-sm font-medium text-[#17365D] mt-1">
                  {UI_TEXT.about.university[lang]}
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="rounded-lg bg-[#F4F6F9] p-3 border border-slate-200">
                  <dt className="text-xs text-slate-500 mb-0.5">
                    {UI_TEXT.about.gradYearLabel[lang]}
                  </dt>
                  <dd className="dir-ltr inline-block text-xl font-bold font-mono tabular-nums text-[#0B1628]">
                    2024
                  </dd>
                </div>
                <div className="rounded-lg bg-[#F4F6F9] p-3 border border-slate-200">
                  <dt className="text-xs text-slate-500 mb-0.5">
                    {UI_TEXT.about.finalGradeLabel[lang]}
                  </dt>
                  <dd className="dir-ltr inline-block text-xl font-bold font-mono tabular-nums text-[#A6841C]">
                    81.30%
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {activePanel === 'languages_soft' && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold text-[#17365D] mb-2">
                  {UI_TEXT.about.languagesHeading[lang]}
                </p>
                <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 px-3.5">
                  {LANGUAGES_LIST.map((item) => (
                    <li
                      key={item.name.en}
                      className="py-2.5 flex items-center justify-between text-sm"
                    >
                      <span className="font-semibold text-[#0B1628]">
                        {item.name[lang]}
                      </span>
                      <span className="text-slate-600">{item.level[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold text-[#17365D] mb-2">
                  {UI_TEXT.about.softSkillsHeading[lang]}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                  {SOFT_SKILLS.map((skill) => (
                    <li key={skill.en} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0"
                      />
                      <span>{skill[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activePanel === 'interests' && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ENGINEERING_INTERESTS.map((interest) => (
                <li
                  key={interest.id}
                  className="rounded-lg bg-[#F4F6F9] border border-slate-200/80 p-3 flex items-start gap-2.5"
                >
                  <span className="mt-0.5">{getInterestIcon(interest.icon)}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0B1628] leading-snug">
                      {interest.title[lang]}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {interest.description[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </InfoModal>
      )}
    </section>
  );
}
