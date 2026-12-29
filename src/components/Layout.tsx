import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, ExternalLink, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import SketchIcon from './artwork/SketchIcon';
import Wordmark from './artwork/Wordmark';
import { resumeData } from '../data/resume';
import { cn } from '../lib/utils';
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const usesFirebase = FIREBASE_ROUTES.some((path) => location.pathname.startsWith(path));
  const firebaseHealth = useFirebaseHealth(usesFirebase);
  const isFirebaseOffline = firebaseHealth.isOffline;

  useDocumentTitle();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isFirebaseOffline) {
      setIsDismissed(false);
    }
  }, [isFirebaseOffline]);

  const showStatus = isFirebaseOffline && !isDismissed;

  return (
    <div className="site-backdrop flex min-h-screen flex-col overflow-x-hidden text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-brand selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>

      <AnimatePresence>
        {showStatus && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-brand text-white overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium">
              <div className="flex items-center gap-2">
                <AlertTriangle size={18} className="animate-pulse" />
                <span>Firebase is currently offline in this preview.</span>
              </div>
              <div className="flex gap-4">
                <a
                  href="https://console.firebase.google.com/project/mike-nguyen-portfolio/firestore"
                  target="_blank"
                  rel="noreferrer"
                  className="underline flex items-center gap-1 hover:text-white/80"
                >
                  Check Firestore <ExternalLink size={14} />
                </a>
                <button
                  onClick={() => setIsDismissed(true)}
                  className="bg-white/20 hover:bg-white/30 px-2 py-1 rounded transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-800/70 dark:bg-[#0b0f19]/90">
        <nav className="max-w-7xl mx-auto px-4 md:px-8 h-[68px] flex items-center justify-between">
          {/* Logo (Mike, 13 Dec): scatter fitted to one line, ending in the amber dot. */}
          <Link
            to="/"
            aria-label={`${resumeData.name}, home`}
            className="flex items-center transition-opacity hover:opacity-80"
          >
            <Wordmark height={30} />
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'px-3 py-2 text-[15px] transition-colors',
                    isActive
                      ? 'font-semibold text-[#1f1f1f] dark:text-white'
                      : 'font-medium text-slate-500 hover:text-[#1f1f1f] dark:text-slate-400 dark:hover:text-white',
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="ml-4 hidden items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950 lg:inline-flex dark:text-slate-400 dark:hover:text-white"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-amber-500 dark:bg-amber-400"
              />
              Open to work
            </Link>
            <button
              onClick={toggleTheme}
              className="ml-1 rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand dark:text-slate-300 dark:hover:bg-slate-800 flex items-center justify-center h-9 w-9 focus-visible:outline-none"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm transition-colors hover:text-brand dark:border-slate-800 dark:bg-slate-900 flex items-center justify-center h-10 w-10 overflow-hidden"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </motion.div>
              </AnimatePresence>
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm transition-colors hover:text-brand dark:border-slate-800 dark:bg-slate-900"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95"
            >
              <div className="flex flex-col gap-4">
                {navItems.map((item) => {
                  const isActive =
                    location.pathname === item.path ||
                    (item.path !== '/' && location.pathname.startsWith(item.path));
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        'px-1 py-2 text-2xl tracking-tight transition-colors',
                        isActive
                          ? 'font-semibold text-[#1f1f1f] dark:text-white'
                          : 'font-medium text-slate-500 hover:text-[#1f1f1f] dark:text-slate-400 dark:hover:text-white',
                      )}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1 pt-[68px] pb-24">
        {/* Fade the new page in, with no exit animation. An AnimatePresence
            "wait" exit here could stall (seen on /projects, 18 Nov) and leave the
            page at opacity 0 until a reload, because `children` is already the
            new route while the old wrapper is still exiting. */}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mx-auto max-w-7xl min-w-0 px-4 md:px-8"
        >
          <ErrorBoundary>{children}</ErrorBoundary>
        </motion.div>
      </main>

      <footer className="border-t border-slate-200 py-12 transition-colors dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <Wordmark height={26} />
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-sm">
              Building practical machine learning, data engineering, and applied AI workflows.
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <a
              href={resumeData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#e8eefe] dark:hover:bg-[#5b84ff]/15"
              aria-label="LinkedIn"
            >
              <SketchIcon name="linkedin" size={26} />
            </a>
            <a
              href={resumeData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#e8eefe] dark:hover:bg-[#5b84ff]/15"
              aria-label="GitHub"
            >
              <SketchIcon name="github" size={26} />
            </a>
            <a
              href={resumeData.kaggle}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#e8eefe] dark:hover:bg-[#5b84ff]/15"
              aria-label="Kaggle"
            >
              <SketchIcon name="kaggle" size={26} />
            </a>
            <a
              href={`mailto:${resumeData.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#e8eefe] dark:hover:bg-[#5b84ff]/15"
              aria-label="Email"
            >
              <SketchIcon name="mail" size={26} />
            </a>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Copyright {new Date().getFullYear()} Tuan Nguyen. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
