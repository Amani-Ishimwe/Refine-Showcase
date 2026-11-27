import React from 'react';
import { Link } from 'react-router-dom';
import { PHILOSOPHIES, PROFILE_CONFIG } from '../constants';

interface AboutProps {
  showFullLink?: boolean;
}

const About: React.FC<AboutProps> = ({ showFullLink = true }) => {
  return (
    <section id="about" className="section-padding">
      <div className="editorial-container space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="label">07 · Philosophy & Principles</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-fg">
              {PROFILE_CONFIG.philosophyHeadline}
            </h2>
          </div>

          {showFullLink && (
            <Link to="/about" className="skeuo-btn-secondary self-start sm:self-auto">
              <span>About Me</span>
              <span>→</span>
            </Link>
          )}
        </div>

        {/* Principles as an editorial index, rather than four separate panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-border">
          {PHILOSOPHIES.map((item) => (
            <article
              key={item.id}
              className="group grid grid-cols-[3rem_1fr] sm:grid-cols-[4.5rem_1fr] gap-3 sm:gap-5 py-5 sm:py-7 border-b border-border md:even:pl-8"
            >
              <span className="font-mono text-xs text-muted pt-1">{item.number}</span>
              <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] gap-2 sm:gap-6 items-baseline">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-fg group-hover:translate-x-1 transition-transform">
                  {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mt-1">{item.shortSummary}</p>
                </div>
                <p className="text-xs sm:text-sm text-fg/80 leading-relaxed">
                  <span className="text-muted">In practice / </span>{item.practicalApplication}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
