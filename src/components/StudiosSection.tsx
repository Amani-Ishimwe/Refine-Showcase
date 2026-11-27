import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIOS_AGENCIES, BOOKING_URL } from '../constants';
import ProjectVisual from './ProjectVisual';

interface StudiosSectionProps {
  showHeaderLink?: boolean;
}

const StudiosSection: React.FC<StudiosSectionProps> = ({ showHeaderLink = true }) => {
  return (
    <section id="studios" className="section-padding">
      <div className="editorial-container space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="label">03 · Studios & Agencies</span>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-fg leading-[1.12]">
              Building teams and creating opportunities.
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Independent ventures focused on turning ideas into digital products, software solutions, and meaningful business experiences.
            </p>
          </div>

          {showHeaderLink && (
            <Link to="/ventures" className="skeuo-btn-secondary self-start lg:self-auto shrink-0">
              <span>Studio Overview</span>
              <span>→</span>
            </Link>
          )}
        </div>

        {/* Studio roster: generous rows with a single shared rhythm */}
        <div className="border-t border-border">
          {STUDIOS_AGENCIES.map((studio) => (
            <article
              key={studio.id}
              className="grid grid-cols-1 md:grid-cols-[minmax(180px,0.8fr)_minmax(0,1.5fr)_auto] gap-5 md:gap-8 py-7 sm:py-9 border-b border-border items-center"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted">{studio.number}</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted font-bold">{studio.category}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg">{studio.name}</h3>
                <p className="text-xs text-muted">{studio.role}</p>
                <div className="hidden md:block max-w-[220px]">
                  <ProjectVisual
                    id={`studio-${studio.id}`}
                    imageUrl={studio.imageUrl}
                    title={studio.name}
                    category={studio.category}
                    schematicType={studio.schematicType}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm sm:text-base text-muted leading-relaxed">{studio.description}</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-fg">
                  {studio.focusAreas.map((area, index) => (
                    <span key={area} className="inline-flex items-center gap-3">
                      {index > 0 && <span className="text-muted">/</span>}{area}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted">
                  {studio.capabilities.map((cap, idx) => (
                    <React.Fragment key={cap}>{idx > 0 && <span>·</span>}<span>{cap}</span></React.Fragment>
                  ))}
                </div>
              </div>

              <div className="flex md:flex-col items-center md:items-end gap-2">
                <a href={studio.websiteUrl || BOOKING_URL} target="_blank" rel="noopener noreferrer" className="skeuo-btn-secondary">
                  <span>Explore</span><span>↗</span>
                </a>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-muted hover:text-fg px-3 py-2">
                  Work together
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudiosSection;
