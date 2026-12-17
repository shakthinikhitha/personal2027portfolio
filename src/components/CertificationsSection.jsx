import { Award, BookOpen, Calendar } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';

export default function CertificationsSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="certifications"
      className="relative py-16 sm:py-24 bg-surface-light overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" aria-hidden="true" />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Continuous Learning"
          title="Certifications &amp; Activities"
          subtitle="Verified technical coursework and academic conference participation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CERTIFICATIONS.map((item, idx) => {
            const Icon = idx === 0 ? BookOpen : Award;
            return (
              <article
                key={item.id}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className="reveal-stagger group rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-electric/25 hover:from-electric/45 hover:via-violetaccent/35 hover:to-accent/45 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="relative h-full rounded-[15px] bg-white/95 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-electric text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-light border border-slate-200 text-xs font-semibold text-primary">
                        <Calendar className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span>{item.date}</span>
                      </span>
                    </div>

                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-primary leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-slate-700">{item.issuer}</p>
                    <p className="mt-3 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
