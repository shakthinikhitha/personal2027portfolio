import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-surface-dark/95 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
        >
          <span className="w-9 h-9 rounded-lg bg-primary text-white font-display font-bold text-sm flex items-center justify-center border border-accent/60 shadow-sm group-hover:border-accent transition-colors">
            {PROFILE.initials}
          </span>
          <span
            className={`font-display font-bold text-base tracking-tight hidden sm:inline transition-colors ${
              scrolled ? 'text-primary' : 'text-white'
            }`}
          >
            {PROFILE.shortName}
            <span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-accent bg-accent/5 font-semibold'
                        : 'text-slate-700 hover:text-primary hover:bg-slate-100'
                      : isActive
                        ? 'text-white bg-white/10 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute bottom-1 left-3 right-3 h-0.5 bg-accent rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Resume CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden p-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              scrolled
                ? 'text-primary hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className={`lg:hidden border-t px-4 pt-3 pb-5 space-y-1 ${
            scrolled
              ? 'bg-white border-slate-200 text-slate-800'
              : 'bg-surface-dark border-white/10 text-slate-100'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={handleNavClick}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent text-white font-semibold'
                    : scrolled
                      ? 'text-slate-700 hover:bg-slate-100 hover:text-primary'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              onClick={handleNavClick}
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
