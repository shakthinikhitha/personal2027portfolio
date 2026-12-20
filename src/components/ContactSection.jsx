import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';

export default function ContactSection() {
  const { ref, isVisible } = useRevealOnScroll();
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 2200);
    } catch {
      setCopiedKey('');
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-white border-t border-slate-200/70 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-slate opacity-50 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-electric/10 blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Get in Touch"
          title="Contact &amp; Recruiter Inquiries"
          subtitle="Available for entry-level software developer roles, internships, and technical interviews."
        />

        {/* Full-Width Direct Contact Details Card */}
        <div className="rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-electric/30 shadow-card">
          <div className="rounded-[15px] bg-surface-light/95 backdrop-blur-md p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 border-b border-slate-200/80">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-primary">
                  Direct Contact Details
                </h3>
                <p className="text-sm text-muted mt-1">
                  Reach out directly via email or phone for placement opportunities and interviews.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 self-start sm:self-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                <span>Open to Opportunities</span>
              </span>
            </div>

            {/* 3-Column Actionable Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 perspective-1000">
              {/* Email Card */}
              <div className="reveal-stagger relative group rounded-xl bg-white border border-slate-200/90 hover:border-electric/50 shadow-sm hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.98]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex flex-col justify-between h-full p-5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/10 to-electric/15 text-primary group-hover:from-accent group-hover:to-rose-600 group-hover:text-white group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-accent/25 flex items-center justify-center shrink-0 transition-all duration-300">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/5 group-hover:bg-accent/10 text-[11px] font-semibold text-primary group-hover:text-accent transition-colors mr-9">
                      <span>Direct Email</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5 min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Email
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-primary group-hover:text-electric transition-colors break-all">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="absolute top-4 right-4 p-2 rounded-lg bg-surface-light hover:bg-primary/10 border border-slate-200/80 text-muted hover:text-primary active:scale-95 transition-all"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div
                style={{ transitionDelay: '80ms' }}
                className="reveal-stagger relative group rounded-xl bg-white border border-slate-200/90 hover:border-electric/50 shadow-sm hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.98]"
              >
                <a
                  href={PROFILE.phoneHref}
                  className="flex flex-col justify-between h-full p-5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/10 to-electric/15 text-primary group-hover:from-accent group-hover:to-rose-600 group-hover:text-white group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-accent/25 flex items-center justify-center shrink-0 transition-all duration-300">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/5 group-hover:bg-accent/10 text-[11px] font-semibold text-primary group-hover:text-accent transition-colors mr-9">
                      <span>Direct Call</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Phone
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-primary group-hover:text-electric transition-colors">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  title="Copy phone number"
                  className="absolute top-4 right-4 p-2 rounded-lg bg-surface-light hover:bg-primary/10 border border-slate-200/80 text-muted hover:text-primary active:scale-95 transition-all"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div
                style={{ transitionDelay: '160ms' }}
                className="reveal-stagger relative group flex flex-col justify-between p-5 rounded-xl bg-white border border-slate-200/90 hover:border-electric/50 shadow-sm hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.98]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/10 to-electric/15 text-primary group-hover:from-primary group-hover:to-electric group-hover:text-white group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-electric/25 flex items-center justify-center shrink-0 transition-all duration-300">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/5 text-[11px] font-semibold text-primary mr-9">
                    Based In
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Location
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-primary">
                    {PROFILE.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('location', PROFILE.location)}
                  aria-label="Copy location"
                  title="Copy location"
                  className="absolute top-4 right-4 p-2 rounded-lg bg-surface-light hover:bg-primary/10 border border-slate-200/80 text-muted hover:text-primary active:scale-95 transition-all"
                >
                  {copiedKey === 'location' ? (
                    <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {copiedKey && (
              <p
                role="status"
                className="text-center text-xs font-semibold text-emerald-700"
              >
                Copied {copiedKey} to clipboard.
              </p>
            )}

            {/* Prominent Centered Download Resume CTA */}
            <div className="pt-2 flex justify-center">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto sm:min-w-[280px] px-7 py-3.5 rounded-xl bg-gradient-to-r from-accent to-rose-600 hover:from-rose-500 hover:to-accent text-white text-sm sm:text-base font-semibold shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-200 hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Download
                  className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
