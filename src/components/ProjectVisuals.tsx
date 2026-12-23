import { useState } from 'react';
import type { Language, ProjectItem } from '../data/portfolioData';

interface ProjectMediaProps {
  project: ProjectItem;
  lang: Language;
  className?: string;
}

export function ProjectMedia({
  project,
  lang,
  className = 'aspect-[16/10]',
}: ProjectMediaProps) {
  const [imgError, setImgError] = useState(false);

  if (project.imageSrc && !imgError) {
    return (
      <div className={`relative w-full ${className} bg-[#0B1628] overflow-hidden`}>
        <img
          src={project.imageSrc}
          alt={project.imageAlt ? project.imageAlt[lang] : project.title[lang]}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return <ProjectSchematicFallback type={project.visualFallbackType} className={className} />;
}

interface ProjectSchematicFallbackProps {
  type: ProjectItem['visualFallbackType'];
  className?: string;
}

function ProjectSchematicFallback({
  type,
  className = 'aspect-[16/10]',
}: ProjectSchematicFallbackProps) {
  if (type === 'student-mgmt') {
    return (
      <div
        className={`relative w-full ${className} bg-[#0E213C] overflow-hidden flex items-center justify-center p-6 sm:p-8 blueprint-grid`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 420 240"
          className="w-full h-full max-w-[380px] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer frame */}
          <rect x="20" y="20" width="380" height="200" rx="12" fill="#0B1628" stroke="#2D4F80" strokeWidth="1.4" />
          {/* Top toolbar */}
          <rect x="20" y="20" width="380" height="40" rx="12" fill="#17365D" />
          <rect x="20" y="46" width="380" height="14" fill="#17365D" />
          <circle cx="42" cy="40" r="4" fill="#D4AF37" />
          <rect x="58" y="36" width="84" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="304" y="32" width="76" height="16" rx="4" fill="#0B1628" stroke="#D4AF37" strokeOpacity="0.7" />
          <rect x="320" y="38" width="44" height="4" rx="2" fill="#D4AF37" />
          {/* Table header */}
          <rect x="38" y="76" width="46" height="6" rx="2" fill="#D4AF37" />
          <rect x="108" y="76" width="80" height="6" rx="2" fill="#94A3B8" />
          <rect x="234" y="76" width="56" height="6" rx="2" fill="#94A3B8" />
          <rect x="330" y="76" width="44" height="6" rx="2" fill="#94A3B8" />
          <line x1="38" y1="92" x2="382" y2="92" stroke="#1E3A63" />
          {/* Rows */}
          {[108, 136, 164, 192].map((y, idx) => (
            <g key={y}>
              <rect x="38" y={y} width="38" height="6" rx="2" fill="#7FA5D8" />
              <rect x="108" y={y} width={idx % 2 === 0 ? 96 : 78} height="6" rx="2" fill="#E2E8F0" fillOpacity="0.9" />
              <rect x="234" y={y} width="54" height="6" rx="2" fill="#5E89C2" />
              <rect x="330" y={y - 2} width="38" height="10" rx="3" fill={idx === 0 || idx === 2 ? '#D4AF37' : '#264875'} fillOpacity={idx === 0 || idx === 2 ? '0.88' : '1'} />
              {idx < 3 && <line x1="38" y1={y + 18} x2="382" y2={y + 18} stroke="#162C4E" />}
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${className} bg-[#0B1628] overflow-hidden flex items-center justify-center p-6 blueprint-grid`}
      aria-hidden="true"
    >
      <div className="w-14 h-14 rounded-xl border border-[#D4AF37]/40 bg-[#17365D]/60 flex items-center justify-center">
        <div className="w-6 h-6 rounded-sm border-2 border-[#D4AF37]" />
      </div>
    </div>
  );
}
