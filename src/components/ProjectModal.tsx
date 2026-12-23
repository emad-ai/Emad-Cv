import { useEffect } from 'react';
import { Check, ExternalLink, Github, Info, X } from 'lucide-react';
import {
  PERSONAL_INFO,
  UI_TEXT,
  type Language,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectMedia } from './ProjectVisuals';

interface ProjectModalProps {
  project: ProjectItem;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#070F1C]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white text-[#0B1628] shadow-2xl border border-slate-200 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <p className="text-xs font-semibold text-[#17365D] truncate">
            {project.category[lang]}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_TEXT.projects.modal.close[lang]}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-[#0B1628] hover:bg-slate-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17365D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* High-res Project Media */}
        <ProjectMedia project={project} lang={lang} className="aspect-[16/9]" />

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold text-[#0B1628] leading-tight"
            >
              {project.title[lang]}
            </h3>
            {project.subtitle && (
              <p className="mt-1.5 text-base font-medium text-slate-600">
                {project.subtitle[lang]}
              </p>
            )}
          </div>

          {project.statusNote && (
            <div className="rounded-xl bg-[#FDF9EC] border border-[#D4AF37]/45 p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#9C7A14] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-bold text-[#0B1628]">
                  {UI_TEXT.projects.modal.statusLabel[lang]}
                </p>
                <p className="mt-0.5 text-slate-700 leading-relaxed">
                  {project.statusNote[lang]}
                </p>
              </div>
            </div>
          )}

          <div>
            <h4 className="text-sm font-bold text-[#0B1628] mb-2">
              {UI_TEXT.projects.modal.overview[lang]}
            </h4>
            <p className="text-[15px] leading-[1.8] text-slate-700">
              {project.fullDescription[lang]}
            </p>
          </div>

          {project.highlights && (
            <div>
              <h4 className="text-sm font-bold text-[#0B1628] mb-3">
                {UI_TEXT.projects.modal.keyFeatures[lang]}
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {project.highlights[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#A6841C] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-5 border-t border-slate-200">
            <h4 className="text-sm font-bold text-[#0B1628] mb-2">
              {UI_TEXT.projects.modal.technologies[lang]}
            </h4>
            <p className="text-sm text-slate-700 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {project.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}
                  <span className="font-semibold text-[#0B1628]">{tech}</span>
                </span>
              ))}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500 max-w-md leading-relaxed">
              {project.hasGithubProfileLink
                ? UI_TEXT.projects.modal.sourceNote[lang]
                : UI_TEXT.projects.modal.noRepoNote[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.hasGithubProfileLink && (
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#0B1628] text-white text-sm font-semibold hover:bg-[#17365D] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{UI_TEXT.projects.githubProfile[lang]}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {UI_TEXT.projects.modal.close[lang]}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
