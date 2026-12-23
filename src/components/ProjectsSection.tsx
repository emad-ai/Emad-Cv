import { useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Star,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECTS,
  UI_TEXT,
  type Language,
  type ProjectFilter,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectMedia } from './ProjectVisuals';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  lang: Language;
}

const FILTER_OPTIONS: { key: ProjectFilter; label: { en: string; ar: string } }[] = [
  { key: 'all', label: { en: 'All', ar: 'الكل' } },
  { key: 'mobile_systems', label: { en: 'Android & Systems', ar: 'أندرويد والأنظمة' } },
  { key: 'ai_robotics', label: { en: 'AI & Robotics', ar: 'الذكاء والروبوتات' } },
  { key: 'web', label: { en: 'Web', ar: 'الويب' } },
];

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  const featuredProject =
    activeFilter === 'all'
      ? filteredProjects.find((p) => p.id === 'moayed-almrisi')
      : undefined;

  const gridProjects =
    activeFilter === 'all'
      ? filteredProjects.filter((p) => p.id !== 'moayed-almrisi')
      : filteredProjects;

  return (
    <section id="projects" className="py-6 sm:py-9 bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        {/* Compact Header + Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-4 w-1 bg-[#D4AF37] rounded-full" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#0B1628]">
              {UI_TEXT.projects.heading[lang]}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصفية المشاريع' : 'Filter projects'}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F6F9] rounded-lg border border-slate-200 self-start sm:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17365D] ${
                    isActive
                      ? 'bg-[#0B1628] text-white'
                      : 'text-slate-600 hover:text-[#0B1628] hover:bg-white'
                  }`}
                >
                  {option.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Prominent Featured Project Card (Zero visible paragraph — click View Details for full info) */}
        {featuredProject && (
          <article className="group mb-3.5 rounded-xl overflow-hidden bg-[#0B1628] text-white border border-[#D4AF37]/60 ring-1 ring-[#D4AF37]/25 shadow-[0_14px_34px_-18px_rgba(11,22,40,0.55)] grid grid-cols-1 md:grid-cols-12 compact-card">
            <button
              type="button"
              onClick={() => setSelectedProject(featuredProject)}
              className="md:col-span-6 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
              aria-label={`${UI_TEXT.projects.viewDetails[lang]}: ${featuredProject.title[lang]}`}
            >
              <ProjectMedia
                project={featuredProject}
                lang={lang}
                className="aspect-[16/9] md:aspect-auto md:h-full min-h-[164px]"
              />
            </button>

            <div className="md:col-span-6 p-4 sm:p-5 flex flex-col justify-center gap-2.5 blueprint-grid">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-[#D4AF37]">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" aria-hidden="true" />
                  <span>{UI_TEXT.projects.featuredTag[lang]}</span>
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="text-slate-300">
                  {lang === 'ar' ? 'تطبيق أندرويد محاسبي' : 'Android Accounting'}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {featuredProject.title[lang]}
              </h3>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-400">
                  {featuredProject.statusLabel?.[lang]}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedProject(featuredProject)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-lg bg-[#D4AF37] text-[#0B1628] text-xs sm:text-sm font-bold hover:bg-[#E6C75E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{UI_TEXT.projects.viewDetails[lang]}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Compact Project Cards Grid — Name + Thumbnail + Category + View Details ONLY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {gridProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col compact-card"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="w-full text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#17365D]"
                aria-label={`${UI_TEXT.projects.viewDetails[lang]}: ${project.title[lang]}`}
              >
                <ProjectMedia
                  project={project}
                  lang={lang}
                  className="aspect-[16/9]"
                />
              </button>

              <div className="p-4 flex flex-col flex-1 gap-2">
                <p className="text-[11px] font-semibold text-[#17365D] truncate">
                  {project.category[lang].split('·')[0].trim()}
                </p>

                <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1628] leading-snug">
                  {project.title[lang]}
                </h3>

                <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-md bg-[#0B1628] text-white text-xs font-semibold hover:bg-[#17365D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{UI_TEXT.projects.viewDetails[lang]}</span>
                    <ArrowIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>

                  {project.hasGithubProfileLink && (
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title[lang]} GitHub`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-500 hover:text-[#0B1628] hover:bg-[#F4F6F9] transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet Single-Line GitHub Profile Link */}
        <div className="mt-5 flex items-center justify-end">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#17365D] hover:text-[#0B1628] transition-colors py-1"
          >
            <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{UI_TEXT.projects.visitGithubBtn[lang]}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Modal with Full Description, Technologies, Features & Status */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
