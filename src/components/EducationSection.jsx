import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';

export default function EducationSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="education"
      className="relative py-16 sm:py-24 bg-white border-y border-slate-200/70 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-slate opacity-55 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute bottom-0 right-12 w-80 h-80 rounded-full bg-violetaccent/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Academic Background"
          title="Education Timeline"
          subtitle="Consistent academic progression leading into computer applications and software development."
        />

        <div className="relative pl-6 sm:pl-9 max-w-4xl space-y-8">
          {/* Gradient Vertical Timeline Rail */}
          <div
            className="absolute left-0 top-3 bottom-3 w-0.5 bg-gradient-to-b from-accent via-electric to-primary rounded-full"
            aria-hidden="true"
          />

          {EDUCATION.map((edu, index) => (
            <article
              key={edu.id}
              style={{ transitionDelay: `${index * 90}ms` }}
              className="reveal-stagger relative"
            >
              {/* Timeline Node */}
              <span
                className={`absolute -left-[31px] sm:-left-[43px] top-6 w-4 h-4 rounded-full border-4 border-white shadow-sm ${
                  edu.current
                    ? 'bg-accent ring-4 ring-accent/25'
                    : 'bg-primary ring-4 ring-electric/15'
                }`}
                aria-hidden="true"
              />

              <div className="rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-electric/20 hover:from-primary/35 hover:via-electric/35 hover:to-accent/35 shadow-sm hover:shadow-card transition-all duration-300">
                <div className="rounded-[15px] bg-surface-light/95 backdrop-blur-md p-5 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            edu.current
                              ? 'bg-gradient-to-r from-accent to-rose-600 text-white shadow-sm'
                              : 'bg-primary/10 text-primary'
                          }`}
                        >
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{edu.period}</span>
                        </span>
                        {edu.location && (
                          <span className="inline-flex items-center gap-1 text-xs text-muted">
                            <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                            <span>{edu.location}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-primary flex items-center gap-2">
                        <GraduationCap
                          className="w-5 h-5 text-electric shrink-0"
                          aria-hidden="true"
                        />
                        <span>{edu.degree}</span>
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-slate-700">
                        {edu.institution}
                      </p>
                    </div>

                    {/* Score Badge */}
                    <div className="inline-flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200/90 shadow-sm shrink-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span>{edu.scoreLabel}</span>
                      </span>
                      <span className="font-display font-bold text-lg sm:text-xl text-primary">
                        {edu.scoreValue}
                      </span>
                    </div>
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
