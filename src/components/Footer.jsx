import { ArrowUp, Mail, Phone } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-surface-dark to-[#090e1c] text-slate-300 border-t border-white/10">
      <div
        className="h-0.5 w-full bg-gradient-to-r from-primary via-electric to-accent opacity-80"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-primary text-white font-display font-bold text-xs flex items-center justify-center border border-accent/60">
                {PROFILE.initials}
              </span>
              <span className="font-display font-bold text-lg text-white">
                {PROFILE.fullName}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              {PROFILE.subtitle} &bull; {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <span>
              &copy; {year} {PROFILE.fullName}.
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
