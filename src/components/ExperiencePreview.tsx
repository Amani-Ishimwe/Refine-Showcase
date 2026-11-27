import React from 'react';
import { Link } from 'react-router-dom';
import { EXPERIENCE_ENTRIES, LEADERSHIP_CLUBS, BOOKING_URL } from '../constants';

const ExperiencePreview: React.FC = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="editorial-container space-y-16">
        {/* Unified Main Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="label">06 · Experience Roadmap & Leadership</span>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-fg leading-[1.12]">
              Professional roadmap & leadership.
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              A structured chronological timeline of engineering roles, architectural contributions, and student club leadership.
            </p>
          </div>

          <Link to="/experience" className="skeuo-btn-secondary self-start lg:self-auto shrink-0">
            <span>Full Experience Roadmap</span>
            <span>→</span>
          </Link>
        </div>

        {/* PART 1: VISUAL VERTICAL ROADMAP TIMELINE */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <h3 className="text-lg sm:text-xl font-bold text-fg">
              Career Roadmap & Workplaces
            </h3>
            <span className="text-xs text-muted font-bold">
              Chronological Timeline
            </span>
          </div>

          {/* Vertical Roadmap Stem Container */}
          <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-border">
            {EXPERIENCE_ENTRIES.map((entry, idx) => (
              <div key={entry.id} className="relative group">
                {/* Milestone Node on the Roadmap Line */}
                <div className="absolute -left-6 sm:-left-10 top-5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-surface border-2 border-fg flex items-center justify-center -translate-x-1/2 group-hover:scale-125 group-hover:border-[#38bdf8] group-hover:shadow-[0_0_8px_rgba(56,189,248,0.5)] transition-all duration-300">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-fg group-hover:bg-[#38bdf8] transition-colors" />
                </div>

                <article className="py-4 sm:py-5 border-b border-border space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-muted">{String(idx + 1).padStart(2, '0')} / {entry.location}</span>
                    <span className="text-xs font-bold text-fg">{entry.period}</span>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xl sm:text-2xl font-bold text-fg tracking-tight">
                      {entry.organization}
                    </h4>
                    <p className="text-xs sm:text-sm font-bold text-fg/90">
                      {entry.position} · <span className="text-muted font-normal">{entry.engagementType}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed pt-1">
                      {entry.context}
                    </p>
                  </div>

                  {/* Responsibilities / Impact */}
                  {entry.responsibilities && (
                    <ul className="pl-0 space-y-1">
                      {entry.responsibilities.slice(0, 2).map((resp, rIdx) => (
                        <li key={rIdx} className="text-xs text-fg flex items-start gap-2">
                          <span className="text-muted font-bold">▪</span>
                          <span className="line-clamp-1">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Unwrapped Technologies & Action */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted font-bold">
                      {entry.skillsDeveloped.map((skill, sIdx) => (
                        <React.Fragment key={skill}>
                          {sIdx > 0 && <span className="opacity-40">·</span>}
                          <span>{skill}</span>
                        </React.Fragment>
                      ))}
                    </div>

                    {entry.relatedWorkPath && (
                      <Link to={entry.relatedWorkPath} className="skeuo-btn shrink-0">
                        <span>View Work</span>
                        <span>↗</span>
                      </Link>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* PART 2: LEADERSHIP (Business Club & IP Club) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-fg">
                Clubs & Initiatives I Lead
              </h3>
              <p className="text-xs text-muted">
                Student and innovation organizations founded and directed.
              </p>
            </div>
            <span className="text-xs text-muted font-bold">
              2 Leadership Roles
            </span>
          </div>

          <div className="border-t border-border">
            {LEADERSHIP_CLUBS.map((club, idx) => (
              <article key={club.id} className="grid grid-cols-1 md:grid-cols-[3rem_minmax(0,1fr)_auto] gap-3 sm:gap-6 items-start py-5 border-b border-border">
                <span className="font-mono text-xs text-muted pt-1">0{idx + 1}</span>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><h4 className="text-xl font-bold text-fg">{club.name}</h4><span className="text-xs text-muted">{club.organization} · {club.position} · {club.period}</span></div>
                  <p className="text-sm text-muted leading-relaxed">{club.description}</p>
                  <p className="text-xs text-fg/80">{club.responsibilities.slice(0, 2).join(' · ')}</p>
                </div>
                <a href={club.clubUrl || BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-muted hover:text-fg px-3 py-2">Explore ↗</a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperiencePreview;
