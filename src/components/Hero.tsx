import React from 'react';
import { SocialIcon } from './SocialLinks';
import { profile, socials, studios } from '../content';

const panels = ['Profile', 'Studios'] as const;

export default function Hero() {
  const [open, setOpen] = React.useState<typeof panels[number] | null>(null);

  return (
    <section className="editorial-container py-14 sm:py-24">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">{profile.shortName}</h1>
        <p className="mt-3 text-muted sm:text-xl">{profile.brandTitle}</p>
        <div className="mt-9 border-t border-border">
          {panels.map(name => (
            <div key={name} className="border-b border-border">
              <button
                aria-expanded={open === name}
                aria-controls={name}
                onClick={() => setOpen(open === name ? null : name)}
                className="flex w-full cursor-pointer items-center justify-between py-5 text-lg font-bold hover:text-muted"
              >
                {name}
                <span aria-hidden="true" className="text-muted text-xl">{open === name ? '−' : '+'}</span>
              </button>
              <div id={name} hidden={open !== name}>
                {name === 'Profile' ? (
                  <div className="flex flex-col sm:flex-row gap-5 pb-6">
                    <img src={profile.portraitUrl} alt={profile.fullName} className="size-32 shrink-0 rounded-full object-cover brightness-[0.45]" />
                    <div className="space-y-2">
                      <h2 className="font-bold">Ishimwe Amani Samuel</h2>
                      <p className="text-sm text-muted">{profile.location.city}, {profile.location.country} · {profile.location.timezone}</p>
                      <p>I design interfaces and build web apps for startups, from early prototypes to production software.</p>
                      <p className="text-sm text-muted">Founder &amp; Product Engineer at Lintel and Rapix</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5 pb-6">
                    {studios.map(studio => (
                      <a key={studio.name} href={studio.websiteUrl || `mailto:${profile.email}?subject=${studio.name}`} className="block group">
                        <span className="font-bold group-hover:underline">{studio.name} <span className="text-sm">{studio.websiteUrl ? "Visit" : "Email"} &rarr;</span></span>
                        <span className="block sm:inline sm:ml-3 text-sm text-muted">{studio.category}</span>
                        <p className="mt-1 text-sm">{studio.tagline}</p>
                        <p className="mt-1 text-sm text-muted">{studio.role}</p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <nav aria-label="Social links" className="mt-4 -ml-3 flex gap-2 text-muted">
          {socials.map(({ name, url }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}
              className="grid size-11 place-items-center rounded-full hover:text-fg [&_svg]:size-5">
              <SocialIcon name={name} />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
