import {
  Languages,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { LANGUAGES, STRENGTHS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';

const STRENGTH_ICONS = {
  Zap,
  Users,
  MessageSquare,
  ShieldCheck,
  RefreshCw,
};

export default function StrengthsLanguagesSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section className="relative py-16 sm:py-24 bg-white border-t border-slate-200/70 overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate opacity-45 pointer-events-none" aria-hidden="true" />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Work Ethic &amp; Communication"
          title="Personal Strengths &amp; Languages"
          subtitle="Core interpersonal attributes and multilingual fluency supporting collaborative software teams."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Personal Strengths */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STRENGTHS.map((strength, idx) => {
              const Icon = STRENGTH_ICONS[strength.iconName] || Zap;
              return (
                <article
                  key={strength.id}
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className="reveal-stagger group p-5 rounded-2xl bg-surface-light/90 backdrop-blur-sm border border-slate-200/80 hover:border-electric/35 shadow-sm hover:shadow-card transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-electric text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary text-base">
                        {strength.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted leading-relaxed">
                        {strength.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Languages Card */}
          <aside className="lg:col-span-4 rounded-2xl p-[1px] bg-gradient-to-br from-electric/50 via-violetaccent/35 to-accent/50 shadow-card">
            <div className="h-full rounded-[15px] bg-gradient-to-br from-primary to-surface-dark text-white p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                    <Languages className="w-5 h-5 text-rose-300" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Languages</h3>
                    <p className="text-xs text-slate-300">Spoken &amp; Written</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {LANGUAGES.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.07] border border-white/10 hover:border-electric/40 transition-colors"
                    >
                      <span className="font-medium text-sm text-white">{lang.name}</span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          lang.level === 'Basic'
                            ? 'bg-accent/25 text-rose-200 border border-accent/30'
                            : 'bg-white/15 text-slate-100'
                        }`}
                      >
                        {lang.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-300 leading-relaxed">
                Comfortable collaborating in diverse, multilingual academic and workplace environments.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
