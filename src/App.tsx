import React from 'react';
import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import WorkPage from './pages/WorkPage';

import { ContentContext, initial, readSite } from './content';

const Admin = React.lazy(() => import('./pages/Admin'));

export default function App() {
  const [content, setContent] = React.useState(initial);
  React.useEffect(() => {
    let live = true;
    const refresh = () => readSite().then(row => {
      if (live) setContent(row.content);
    }).catch(error => console.error('Portfolio unavailable', error));
    refresh();
    window.addEventListener('focus', refresh);
    return () => { live = false; window.removeEventListener('focus', refresh); };
  }, []);

  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') !== 'light');

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="editorial-container">
        <nav aria-label="Main" className="flex items-center gap-6 py-6 text-sm font-bold text-muted">
          <NavLink reloadDocument={window.location.pathname === '/admin'} to="/" className="aria-[current=page]:text-fg hover:text-fg">Home</NavLink>
          <NavLink reloadDocument={window.location.pathname === '/admin'} to="/work" className="aria-[current=page]:text-fg hover:text-fg">Work</NavLink>
          <button
            className="ml-auto -my-3 -mr-3 grid size-11 place-items-center rounded-full cursor-pointer hover:text-fg"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setDark(!dark)}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </>
              ) : (
                <path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z" />
              )}
            </svg>
          </button>
        </nav>
      </div>
      <ContentContext.Provider value={content}>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<WorkPage />} />
          <Route caseSensitive path="/admin" element={window.location.pathname !== '/admin' ? <Navigate to="/" replace /> : <React.Suspense fallback="Loading editor..."><Admin onPublish={setContent} /></React.Suspense>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      </ContentContext.Provider>
    </BrowserRouter>
  );
}
