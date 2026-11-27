import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PROFILE_CONFIG } from '../constants';
import SocialLinks from './SocialLinks';

interface NavigationProps {
  toggleTheme: () => void;
  currentTheme: 'light' | 'dark';
}

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Work', path: '/work' },
  { name: 'Products', path: '/products' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Services', path: '/services' },
  { name: 'Experience', path: '/experience' },
  { name: 'Initiatives', path: '/initiatives' },
  { name: 'Contact', path: '/contact' },
];

const Navigation: React.FC<NavigationProps> = ({ toggleTheme, currentTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledRatio = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolledRatio);
      setScrolled(winScroll > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/projects') {
      return location.pathname === '/projects' || location.pathname.startsWith('/projects/');
    }
    if (path === '/work') {
      return (
        location.pathname === '/work' ||
        location.pathname.startsWith('/project/') ||
        location.pathname.startsWith('/work/')
      );
    }
    if (path === '/gallery') {
      return location.pathname === '/gallery';
    }
    if (path === '/services' && location.pathname === '/pricing') return true;
    if (path === '/initiatives' && location.pathname === '/ventures') return true;
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <>
      {/* Sleek Glowing Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[100] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#818cf8] transition-all duration-150 ease-out shadow-[0_0_10px_rgba(56,189,248,0.7)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="fixed top-2.5 sm:top-5 left-0 right-0 z-50 px-2.5 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Top Navbar Row matching Photo 2: Left Logo+Name, Right Theme-Toggle + Pill Container (Book a call + 2-line menu) */}
          <div
            className={`glass-pill rounded-full px-2 sm:px-5 py-1 sm:py-2 flex items-center justify-between gap-1.5 sm:gap-3 transition-all duration-300 ${
              scrolled
                ? 'shadow-lg border-border-strong/40 backdrop-blur-xl'
                : 'shadow-sm border-border'
            }`}
          >
            {/* Left: App Grid Icon / Logo + Brand Name */}
            <Link
              to="/"
              className="group flex items-center gap-1.5 sm:gap-3 shrink-0 focus:outline-none min-w-0"
              aria-label="Ishimwe Amani Samuel — Home"
            >
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-fg text-bg flex items-center justify-center p-1 shrink-0 overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-200">
                <img
                  src="/logo.png"
                  alt="Amani Samuel Logo"
                  className="w-full h-full object-contain invert dark:invert-0"
                />
              </div>
              <span className="text-[10px] min-[360px]:text-xs sm:text-base font-bold tracking-tight text-fg font-sans whitespace-nowrap">
                AMANI SAMUEL
              </span>
            </Link>

            {/* Right: Theme Toggle Icon + Pill Container (Book a call + 2-line menu icon) */}
            <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
              {/* Enlarged Prominent Tactile Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                type="button"
                className="skeuo-btn-secondary !w-9 !h-9 !min-w-9 !p-0 sm:!w-11 sm:!h-11 rounded-full flex items-center justify-center cursor-pointer text-fg transition-all duration-200 hover:scale-105 active:scale-95 shrink-0 shadow-sm relative z-10"
                aria-label={currentTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                title={currentTheme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              >
                {currentTheme === 'light' ? (
                  <svg
                    className="w-4 h-4 sm:w-[22px] sm:h-[22px] shrink-0 transition-transform duration-200 hover:rotate-12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 sm:w-[22px] sm:h-[22px] shrink-0 transition-transform duration-200 hover:rotate-45"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                )}
              </button>

              {/* Pill Container from Photo 2: Book a call + 2-line menu icon */}
              <div className="bg-[#121214] text-white dark:bg-[#1a1a1e] rounded-full p-1 pl-2.5 sm:pl-4 flex items-center gap-1 sm:gap-2.5 shadow-sm border border-white/10 shrink-0">
                <a
                  href={PROFILE_CONFIG.contact.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] min-[360px]:text-xs sm:text-sm font-bold tracking-tight text-white hover:text-white/80 transition-colors py-1 shrink-0 whitespace-nowrap"
                >
                  Book a call
                </a>

                {/* Exact 2-Line Menu Trigger Button from Photo 2 with Smooth Animated Morphing */}
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 flex items-center justify-center cursor-pointer shrink-0 active:scale-90"
                >
                  <div className="flex flex-col gap-1 w-3 sm:w-4 items-center justify-center">
                    <span
                      className={`h-[1.5px] w-full bg-white rounded-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'rotate-45 translate-y-[2.75px]' : ''
                      }`}
                    />
                    <span
                      className={`h-[1.5px] w-full bg-white rounded-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? '-rotate-45 -translate-y-[2.75px]' : ''
                      }`}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Navigation Drawer / Overlay Menu with Opening Animations */}
          {isOpen && (
            <>
              {/* Backdrop Blur Overlay with Smooth Fade-In */}
              <div
                className="fixed inset-0 bg-black/45 backdrop-blur-sm -z-10 animate-backdrop-in"
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
              />

              <div className="mt-2 bg-bg/95 backdrop-blur-2xl border border-border-strong/70 p-5 sm:p-7 max-h-[82vh] overflow-y-auto space-y-5 shadow-2xl rounded-2xl animate-drawer-in">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-bold text-fg">Explore</span>
                    <span className="font-mono text-[10px] text-muted">00 / {String(NAV_LINKS.length).padStart(2, '0')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="text-[11px] text-muted hover:text-fg cursor-pointer px-2 py-1 transition-colors"
                  >
                    Close <span aria-hidden="true">×</span>
                  </button>
                </div>

                <nav aria-label="Main navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                  {NAV_LINKS.map((link, idx) => {
                    const active = isActive(link.path);
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        style={{ animationDelay: `${idx * 24}ms` }}
                        aria-current={active ? 'page' : undefined}
                        className={`animate-nav-item group flex items-center gap-4 py-3 border-b border-border transition-colors ${active ? 'text-fg' : 'text-muted hover:text-fg'}`}
                      >
                        <span className={`font-mono text-[10px] ${active ? 'text-[#38bdf8]' : 'text-subtle group-hover:text-[#38bdf8]'}`}>{String(idx + 1).padStart(2, '0')}</span>
                        <span className="flex-1 text-sm sm:text-base font-semibold">{link.name}</span>
                        <span className="text-xs opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all" aria-hidden="true">↗</span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[11px]">
                  {[
                    { name: 'Pricing', path: '/pricing' },
                    { name: 'Studios', path: '/ventures' },
                    { name: 'Writing', path: '/writing/doc-skill' },
                    { name: 'About', path: '/about' },
                  ].map((action) => (
                    <Link key={action.name} to={action.path} onClick={() => setIsOpen(false)} className="text-muted hover:text-fg transition-colors">
                      {action.name} <span aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </div>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-[11px] text-muted flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Kigali, Rwanda <span className="opacity-40">/</span> Available for select projects
                  </div>
                  <SocialLinks variant="compact" />
                </div>
              </div>
            </>
          )}
        </div>
      </header>
    </>
  );
};

export default Navigation;
