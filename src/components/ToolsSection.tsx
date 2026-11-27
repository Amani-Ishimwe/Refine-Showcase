import React from 'react';

interface RealWorldLogoItem {
  name: string;
  svg: React.ReactNode;
}

const REAL_WORLD_LOGOS: RealWorldLogoItem[] = [
  {
    name: 'Figma',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M8.5 2A3.5 3.5 0 0 0 5 5.5 3.5 3.5 0 0 0 8.5 9H12V2H8.5zM12 2v7h3.5a3.5 3.5 0 1 0 0-7H12zm3.5 7a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM5 12.5A3.5 3.5 0 0 0 8.5 16H12V9H8.5A3.5 3.5 0 0 0 5 12.5zm0 7A3.5 3.5 0 0 0 8.5 23a3.5 3.5 0 0 0 3.5-3.5V16H8.5A3.5 3.5 0 0 0 5 19.5z" />
      </svg>
    ),
  },
  {
    name: 'Affinity Designer',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M10.4 2 2 16.5l3.2 5.5h13.6l3.2-5.5L13.6 2h-3.2zm1.6 4.2 5.8 10H6.2l5.8-10z" />
      </svg>
    ),
  },
  {
    name: 'Framer',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
      </svg>
    ),
  },
  {
    name: 'Webflow',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="m24 4.5-7.6 15h-4.7l3.2-6.2h-.2C12 16.8 8.3 19.1 3 19.5v-6.1s3.4-.2 5.4-2.4H3V4.5h6.1v5.2h.1l2.6-5.2h4.6v5.1h.2l2.7-5.1H24z" />
      </svg>
    ),
  },
  {
    name: 'WordPress',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM3.6 12c0-1.2.3-2.3.7-3.3l4 11c-2.8-1.4-4.7-4.3-4.7-7.7zm8.4 8.4c-.8 0-1.6-.1-2.4-.4l2.5-7.4 2.6 7.1c-.8.5-1.7.7-2.7.7zm1.1-12.4c.5 0 1-.1 1-.1.5-.1.4-.8-.1-.7 0 0-1.4.1-2.4.1-.9 0-2.3-.1-2.3-.1-.5 0-.6.7-.1.7 0 0 .5.1.9.1l1.4 3.8-2 6-3.3-9.8c.5 0 1-.1 1-.1.5-.1.4-.8-.1-.7 0 0-1.4.1-2.4.1h-.6C6.4 5.2 9 3.6 12 3.6c2.2 0 4.2.8 5.7 2.2-.4 0-.8.3-.8.9 0 .6.4 1.1.8 1.8.3.6.6 1.3.6 2.3 0 .7-.3 1.6-.6 2.7l-.9 3-3.7-8.5z" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
      </svg>
    ),
  },
  {
    name: 'React',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c2.54 0 4.894-.79 6.834-2.135L9.29 8.85V16.8H7.68V7.2h1.68l8.938 11.45A11.95 11.95 0 0 0 24 12c0-6.627-5.373-12-12-12zm4.32 7.2v9.6h-1.6V7.2h1.6z" />
      </svg>
    ),
  },
  {
    name: 'Vue.js',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M24 1.61h-9.94L12 5.16 9.94 1.61H0l12 20.78ZM12 14.08 5.16 2.23h4.43L12 6.41l2.41-4.18h4.43Z" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913-.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l7.44 4.3c.46.26 1.04.26 1.5 0l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3c-.23-.13-.51-.2-.78-.2z" />
      </svg>
    ),
  },
  {
    name: 'NestJS',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 14.5c-1.5 1.5-3.8 2-5.8 1.2-2-.8-3.4-2.7-3.6-4.9-.2-2.2.9-4.3 2.8-5.4.4-.2.9.1.8.6-.2 1.3.4 2.6 1.5 3.3 1.1.7 2.5.6 3.5-.2.4-.3.9 0 .9.5.1 1.8-.6 3.6-2.1 4.9z" />
      </svg>
    ),
  },
  {
    name: 'Laravel',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="m23.6 7.5-4.8-2.8a1 1 0 0 0-1 0l-4.8 2.8a1 1 0 0 0-.5.9v5.2l-2.8 1.6V4.7a1 1 0 0 0-.5-.9L4.4 1a1 1 0 0 0-1 0L.5 2.7a1 1 0 0 0-.5.9v11.2c0 .4.2.7.5.9l8.7 5v2.3c0 .4.2.7.5.9l4.8 2.8a1 1 0 0 0 1 0l8.1-4.7a1 1 0 0 0 .5-.9V8.4a1 1 0 0 0-.5-.9z" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 2C7 2 3 5.5 3 10c0 3.2 2.1 6 5.2 7.2V22l3.8-2v-2.1c.3 0 .7.1 1 .1 5 0 9-3.5 9-8s-4-8-10-8zm-2 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
      </svg>
    ),
  },
  {
    name: 'Prisma',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M21.807 18.285 13.553.756a1.324 1.324 0 0 0-2.299-.12L2.14 14.92a1.34 1.34 0 0 0 .206 1.662l6.855 6.84a1.33 1.33 0 0 0 1.31.34l10.506-3.09a1.336 1.336 0 0 0 .79-2.387zm-10.67 2.912L13.15 5.65l6.21 13.175-8.223 2.372z" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M13 3h3v3h-3V3zM9 7h3v3H9V7zm4 0h3v3h-3V7zM5 11h3v3H5v-3zm4 0h3v3H9v-3zm4 0h3v3h-3v-3zm4 0h3v3h-3v-3zM2 15h19c.6 0 1.5-.3 2-1-.6-1.2-1.8-1.5-2.8-1.4-.2-1.2-1.1-2.2-2.2-2.6-.5.8-.6 1.8-.3 2.7H2c-.6 2.8.8 6.3 3.8 7.6 1.8.8 3.9.9 5.9.7 4.4-.4 8-3 9.8-7H2v1z" />
      </svg>
    ),
  },
  {
    name: 'Git',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M23.546 10.93 13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.907l2.658 2.66c.645-.223 1.387-.078 1.903.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.605-.406-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
      </svg>
    ),
  },
  {
    name: 'OpenAI',
    svg: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 5.98 5.98 0 0 0 4.5 2.01 6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.73-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5z" />
      </svg>
    ),
  },
];

const ToolsSection: React.FC = () => {
  const marqueeItems = [...REAL_WORLD_LOGOS, ...REAL_WORLD_LOGOS];

  return (
    <section id="tools" className="section-padding overflow-hidden">
      <div className="editorial-container text-left space-y-2">
        <span className="label">Tools &amp; Stack</span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-fg">
          Tools I use <span className="text-muted">daily.</span>
        </h2>
        <p className="text-sm text-muted max-w-xl leading-relaxed">
          A daily toolkit for shaping ideas, designing with intent, and bringing products to life.
        </p>
      </div>

      {/* A framed ribbon of tools keeps the logos distinct without turning them into tiles */}
      <div className="mt-8 w-full overflow-hidden border-y border-border py-5 sm:py-6">
        <div className="animate-marquee flex items-center gap-10 sm:gap-14">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="inline-flex items-center gap-3 shrink-0 select-none text-fg/80 hover:text-fg transition-colors duration-200 cursor-default"
            >
              <span className="inline-flex items-center justify-center text-fg/80">
                {item.svg}
              </span>
              <span className="text-sm sm:text-base font-bold text-fg tracking-tight">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
