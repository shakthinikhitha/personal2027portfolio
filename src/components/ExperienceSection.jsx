import { Briefcase, Building2, Calendar, CheckCircle2, Terminal } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';

export default function ExperienceSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 bg-surface-light overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-16 right-0 w-72 h-72 rounded-full bg-electric/10 blur-3xl translate-x-1/3 pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Practical Experience"
          title="Internship Experience"
          subtitle="Hands-on industry exposure building a Python and Flask invoice information extraction application."
        />

        <div className="relative pl-6 sm:pl-8 border-l-2 border-electric/30 space-y-8">
          {EXPERIENCE.map((item) => (
            <article key={item.id} className="relative">
              {/* Timeline Node */}
              <span
                className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-accent border-4 border-white ring-4 ring-accent/20 shadow-sm"
                aria-hidden="true"
              />

              <div className="rounded-2xl p-[1px] bg-gradient-to-br from-electric/30 via-white to-accent/25 shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="relative rounded-[15px] bg-white/95 backdrop-blur-md p-6 sm:p-8 overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 border-b border-slate-100">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 text-xs font-semibold mb-2.5">
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.type}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-primary">
                        {item.role}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-slate-700 font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-accent" aria-hidden="true" />
                          <span>{item.company}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-muted">
                          <Calendar className="w-4 h-4 text-electric" aria-hidden="true" />
                          <span>{item.duration}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted mr-1">
                        <Terminal className="w-3.5 h-3.5 text-electric" aria-hidden="true" />
                        Core Stack:
                      </span>
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-primary to-electric text-white text-xs font-mono font-semibold shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                      Key Responsibilities &amp; Contributions
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {item.responsibilities.map((resp, idx) => (
                        <li
                          key={resp}
                          style={{ transitionDelay: `${idx * 60}ms` }}
                          className="reveal-stagger flex items-start gap-2.5 p-3.5 rounded-xl bg-surface-light border border-slate-200/70 hover:border-electric/30 text-sm text-slate-700 leading-relaxed transition-colors"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-accent shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
