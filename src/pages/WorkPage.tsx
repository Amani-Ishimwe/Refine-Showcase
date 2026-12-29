import { Fragment, useState } from 'react';
import SEOHead from '../components/SEOHead';
import { useContent, type Entry } from '../content';

const filters = ['All', 'Screens', 'Notes', 'Products'] as const;

function Preview({ entry }: { entry: Entry }) {
  const { profile } = useContent();
  if (entry.type === 'Products') {
    const href = entry.url || `mailto:${profile.email}?subject=${encodeURIComponent('Question about ' + entry.title)}`;
    return (
      <article aria-label={entry.title} className="pb-8 md:pb-0">
        <figure>
          <img src={entry.image} alt={entry.alt} className="w-full" />
          {entry.concept && <figcaption className="mt-2 text-xs text-muted">Concept preview</figcaption>}
        </figure>
        <h2 className="mt-5 text-2xl tracking-tight">{entry.title}</h2>
        <p className="mt-2 max-w-[50ch] text-muted leading-relaxed">{entry.body}</p>
        <a href={href} className="mt-5 inline-flex items-center gap-3 rounded-full bg-fg px-5 py-3 text-sm font-bold text-bg hover:opacity-80">
          {entry.cta || (entry.url ? 'Visit ' : 'Email me about ') + entry.title}
          <span aria-hidden="true">&nearr;</span>
        </a>
      </article>
    );
  }

  return (
    <article aria-label={entry.title} className="pb-8 md:pb-0">
      {entry.type === 'Screens' ? (
        <a href={entry.image} target="_blank" rel="noopener noreferrer"
          aria-label={`Open ${entry.title} at full size`} className="block cursor-zoom-in">
          <img src={entry.image} alt={entry.alt} width="1500" height="1125" className="w-full" />
        </a>
      ) : (
        <div className="md:pt-6">
          <h2 className="hidden md:block text-xs uppercase tracking-[0.16em] text-muted">
            {entry.title}
          </h2>
          <p className="text-balance text-3xl lg:text-5xl leading-[1.12] tracking-tight md:mt-8 italic">
            {entry.preview}
          </p>
        </div>
      )}
      <p className="mt-5 whitespace-pre-line max-w-[55ch] text-muted leading-relaxed sm:text-lg">{entry.body}</p>
    </article>
  );
}

export default function WorkPage() {
  const { feed } = useContent();
  const [filter, setFilter] = useState<typeof filters[number]>('All');
  const [selection, setSelection] = useState<Entry | undefined>(feed[0]);
  const entries = feed.filter(entry => filter === 'All' || entry.type === filter);
  const active = entries.find(item => item.title === selection?.title) ?? entries[0];

  return (
    <div className="editorial-container py-10 sm:py-16">
      <SEOHead />
      <header className="flex flex-wrap items-baseline gap-x-12 gap-y-4 mb-7 sm:mb-12">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">Work</h1>
        <div role="group" aria-label="Filter work" className="flex gap-5 sm:gap-7">
          {filters.map(label => (
            <button key={label} aria-pressed={filter === label}
              onClick={() => { setSelection(active); setFilter(label); }}
              className="cursor-pointer py-3 text-sm font-bold text-muted hover:text-fg aria-pressed:text-fg aria-pressed:underline underline-offset-8">
              {label}
            </button>
          ))}
        </div>
      </header>
      {!entries.length && <p className="text-muted">Nothing published here yet.</p>}
      <div className="md:grid md:grid-cols-[minmax(17rem,2fr)_3fr] md:gap-x-10 lg:gap-x-20 md:items-start"
        style={{ gridTemplateRows: `repeat(${entries.length}, max-content) 1fr` }}>
        {entries.map(entry => (
          <Fragment key={entry.title}>
            <button aria-pressed={entry === active}
              onClick={event => {
                const button = event.currentTarget;
                setSelection(entry);
                if (window.matchMedia('(width < 48rem)').matches) {
                  requestAnimationFrame(() => button.scrollIntoView({ block: 'nearest' }));
                }
              }}
              className="group col-start-1 flex w-full items-baseline justify-between gap-4 border-t border-border py-4 text-left cursor-pointer text-muted hover:text-fg aria-pressed:text-fg">
              <span className="text-lg leading-tight tracking-tight group-aria-pressed:font-bold">
                {entry.title}
              </span>
              <span className="shrink-0 text-xs">
                {entry.type.slice(0, -1)}
                <span aria-hidden="true" className="inline-block ml-2 invisible group-aria-pressed:visible rotate-90 md:rotate-0">&rarr;</span>
              </span>
            </button>
            {entry === active && (
              <div className="md:col-start-2 md:row-span-full md:sticky md:top-6" aria-live="polite">
                <Preview entry={entry} />
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
