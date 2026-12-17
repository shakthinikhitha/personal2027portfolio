import { CheckCircle2, Code2, Database, Layout, Server } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
};

export default function SkillsSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 bg-surface-light overflow-hidden"
    >
      {/* Subtle Background Graphics */}
      <div className="absolute inset-0 bg-dot-pattern opacity-45 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-12 right-0 w-80 h-80 rounded-full bg-electric/10 blur-3xl translate-x-1/3 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-12 left-0 w-80 h-80 rounded-full bg-violetaccent/10 blur-3xl -translate-x-1/3 pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies &amp; Tools I Work With"
          subtitle="Organised across programming languages, frontend development, backend frameworks, and database technologies applied in my coursework and internship."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.iconName] || Code2;
            return (
              <article
                key={category.id}
                style={{ transitionDelay: `${index * 80}ms` }}
                className="reveal-stagger group relative rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-electric/25 hover:from-primary/40 hover:via-electric/45 hover:to-accent/45 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
              >
                <div className="relative h-full rounded-[15px] bg-white/90 backdrop-blur-md p-6 flex flex-col overflow-hidden">
                  {/* Top Gradient Accent Bar */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.accentColor}`}
                    aria-hidden="true"
                  />

                  <div className="flex items-start gap-3.5 pb-5 border-b border-slate-100">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-electric text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-primary leading-snug">
                        {category.title}
                      </h3>
                      <p className="text-xs text-muted mt-1 leading-relaxed">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 flex-1">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="p-3 rounded-xl bg-surface-light/90 hover:bg-gradient-to-r hover:from-primary/[0.04] hover:to-electric/[0.05] border border-slate-100 hover:border-electric/25 transition-all duration-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-semibold text-sm text-primary">
                            {skill.name}
                          </span>
                        </div>
                        <p className="text-xs text-muted mt-1 pl-6 leading-relaxed">
                          {skill.context}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-muted">
                    <span>Category Stack</span>
                    <span className="font-mono font-semibold text-primary">
                      {category.skills.length}{' '}
                      {category.skills.length === 1 ? 'Technology' : 'Technologies'}
                    </span>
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
