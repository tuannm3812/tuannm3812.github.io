import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import Wordmark from './artwork/Wordmark';
import { resumeData } from '../data/resume';
import { useFirebaseHealth } from '../hooks/useFirebaseHealth';
import ErrorBoundary from './ErrorBoundary';
import useDocumentTitle from '../hooks/useDocumentTitle';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Experience', path: '/experience' },
  { name: 'Projects', path: '/projects' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

// Only these routes read or write Firestore, so the connectivity banner (and the
// Firebase SDK it loads) stays out of the way everywhere else.
const FIREBASE_ROUTES = ['/blog', '/contact'];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isDismissed, setIsDismissed] = useState(false);
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const usesFirebase = FIREBASE_ROUTES.some((path) => pathname.startsWith(path));
  const { isOffline } = useFirebaseHealth(usesFirebase);

  useDocumentTitle();

  // A link opens the next page at its top. Back and forward keep the browser's position.
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, navigationType]);

  useEffect(() => {
    if (!isOffline) setIsDismissed(false);
  }, [isOffline]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <nav className="site-nav" aria-label="Pages">
        <Link
          to="/"
          aria-label="Mike Nguyen, home"
          className="brand inline-flex flex-none items-center"
        >
          <Wordmark />
        </Link>
        <div className="tabs">
          {navItems.map(({ name, path }) => {
            const isActive = path === '/' ? pathname === path : pathname.startsWith(path);
            return (
              <Link key={path} to={path} aria-current={isActive ? 'page' : undefined}>
                {name}
              </Link>
            );
          })}
        </div>
        <span className="open-to-work">Open to work</span>
      </nav>

      {isOffline && !isDismissed && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 bg-sky-light px-4 py-2 text-[15px]"
        >
          Comments and the contact form can't connect right now.
          <button
            type="button"
            onClick={() => setIsDismissed(true)}
            className="min-h-8 font-semibold underline underline-offset-4"
          >
            Dismiss
          </button>
        </div>
      )}

      <main id="main-content" className="flex-1">
        <ErrorBoundary key={pathname}>{children}</ErrorBoundary>
      </main>

      <footer className={`band band-deep ${pathname === '/contact' ? '!py-8' : ''}`}>
        {pathname !== '/contact' && (
          <div className="mb-11">
            <p className="kicker">Contact</p>
            <h2>Have a messy data question? Let's talk.</h2>
            <p className="lead mt-[18px]">Open to applied AI and ML engineering roles in Sydney.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn">
                Get in touch
              </Link>
              {pathname !== '/experience' && (
                <Link to="/experience" className="btn btn-quiet">
                  See experience
                </Link>
              )}
            </div>
          </div>
        )}
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-white/25 pt-5">
          <span>Tuan (Mike) Nguyen, Sydney</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {(
              [
                ['LinkedIn', resumeData.linkedin],
                ['GitHub', resumeData.github],
                ['Kaggle', resumeData.kaggle],
              ] as const
            ).map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="link">
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
