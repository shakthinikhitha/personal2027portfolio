import {
  Briefcase,
  Code2,
  GraduationCap,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import TiltCard from './TiltCard';

const ABOUT_CARDS = [
  {
    id: 'education-card',
    icon: GraduationCap,
    eyebrow: 'Academic Foundation',
    title: 'BCA Student – Mount Carmel College',
    description:
      'Pursuing Bachelor of Computer Applications in Bengaluru (Expected Graduation: 2027, CGPA: 7.5).',
    tag: 'Class of 2027',
    gradient: 'from-primary via-electric to-violetaccent',
    iconBg: 'bg-gradient-to-br from-primary to-electric text-white',
    badgeClass: 'bg-electric/10 text-electric border-electric/20',
  },
  {
    id: 'internship-card',
    icon: Briefcase,
    eyebrow: 'Industry Experience',
    title: 'Internship Experience – SraAI Enterprise',
    description:
      'App Developer / Python Developer Intern (June 2026 – November 2026) building real-world business tooling.',
    tag: 'SraAI Enterprise Pvt. Ltd.',
    gradient: 'from-accent via-violetaccent to-electric',
    iconBg: 'bg-gradient-to-br from-accent to-rose-600 text-white',
    badgeClass: 'bg-accent/10 text-accent border-accent/20',
  },
  {
    id: 'app-dev-card',
    icon: Layers,
    eyebrow: 'Full-Stack Focus',
    title: 'Application Development',
    description:
      'Building web-based interfaces and database-backed workflows using React.js, HTML5, CSS3, JavaScript, MySQL, and Supabase.',
    tag: 'Web & Database',
    gradient: 'from-electric via-primary to-violetaccent',
    iconBg: 'bg-gradient-to-br from-electric to-violetaccent text-white',
    badgeClass: 'bg-violetaccent/10 text-violetaccent border-violetaccent/20',
  },
  {
    id: 'python-flask-card',
    icon: Terminal,
    eyebrow: 'Core Engineering',
    title: 'Python and Flask Development',
    description:
      'Developed a web-based Purchase Bill and Sales Invoice Data Extraction System to simplify invoice collection.',
    tag: 'Python & Flask',
    gradient: 'from-violetaccent via-accent to-primary',
    iconBg: 'bg-gradient-to-br from-primary to-accent text-white',
    badgeClass: 'bg-primary/10 text-primary border-primary/20',
  },
];

const FOCUS_PILLS = [
  'Application Development',
  'Python & Flask',
  'Frontend Interfaces',
  'Database Integration',
];

export default function AboutSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-surface-light via-white to-surface-light border-b border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Architectural Grid & Soft Glowing Orbs */}
      <div className="absolute inset-0 bg-grid-slate opacity-80 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-electric/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-0 w-[440px] h-[440px] rounded-full bg-violetaccent/10 blur-3xl translate-x-1/3 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-accent/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Abstract Floating 3D Geometric Shapes (Background Layer) */}
      <div
        className="hidden lg:block absolute top-16 right-16 w-20 h-20 rounded-2xl border border-electric/20 bg-white/40 backdrop-blur-md shadow-glass rotate-12 animate-float-slow pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute bottom-16 left-12 w-14 h-14 rounded-xl border border-accent/25 bg-gradient-to-br from-white/70 to-rose-50/40 backdrop-blur-md shadow-glass -rotate-12 animate-float-reverse pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Introduction */}
          <div className="lg:col-span-6 space-y-6">
            {/* Animated Section Label */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-electric/20 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                About Me
              </span>
              <Sparkles className="w-3.5 h-3.5 text-violetaccent" aria-hidden="true" />
            </div>

            {/* Heading + Animated Gradient Underline */}
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-primary leading-[1.15]">
                Building Practical Software{' '}
                <span className="bg-gradient-to-r from-primary via-electric to-accent bg-clip-text text-transparent">
                  With Clean Foundations
                </span>
              </h2>
              <div
                className="mt-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-accent via-violetaccent to-electric accent-underline"
                aria-hidden="true"
              />
            </div>

            {/* Highlighted Narrative Paragraphs */}
            <div className="space-y-4 text-slate-700 text-base sm:text-[1.0625rem] leading-relaxed">
              <p>
                I am a{' '}
                <span className="font-semibold text-primary">
                  Bachelor of Computer Applications (BCA)
                </span>{' '}
                student at{' '}
                <span className="font-semibold text-electric">
                  Mount Carmel College
                </span>
                , Bengaluru (expected graduation: {PROFILE.expectedGraduation}, CGPA:{' '}
                {PROFILE.cgpa}), with a strong interest in software and application
                development.
              </p>

              <p>
                During my internship at{' '}
                <span className="font-semibold text-accent">
                  SraAI Enterprise Pvt. Ltd.
                </span>
                , I worked with{' '}
                <span className="font-semibold text-primary">Python and Flask</span> to
                develop a web-based{' '}
                <span className="font-semibold text-accent">
                  Purchase Bill and Sales Invoice Data Extraction System
                </span>{' '}
                designed to simplify invoice data collection and help reduce manual data
                entry for small businesses.
              </p>

              <p>
                Alongside backend logic and database integration with{' '}
                <span className="font-semibold text-electric">MySQL and Supabase</span>,
                I build responsive web applications using{' '}
                <span className="font-semibold text-primary">
                  React.js, HTML5, CSS3, and JavaScript
                </span>
                . I am eager to solve real-world problems through technology and
                continuously learn modern software practices.
              </p>
            </div>

            {/* Decorative Focus Bar */}
            <div className="pt-2">
              <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-glass">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                  <Code2 className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>Core Development Interests</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {FOCUS_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-primary/[0.06] to-electric/[0.08] border border-primary/15 text-xs font-semibold text-primary"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Layered 3D Glassmorphism Cards */}
          <div className="lg:col-span-6 relative">
            {/* Layered Orbital Backdrop Graphic Behind Cards */}
            <div
              className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-primary/15 via-electric/15 to-accent/15 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute -inset-3 rounded-[32px] border border-dashed border-electric/20 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden md:flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-violetaccent/20 pointer-events-none animate-spin-slow"
              aria-hidden="true"
            >
              <span className="w-3 h-3 rounded-full bg-accent/60 -translate-y-36 shadow-sm" />
            </div>

            {/* 2x2 Interactive 3D Card Grid */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {ABOUT_CARDS.map((card, index) => {
                const Icon = card.icon;
                return (
                  <TiltCard
                    key={card.id}
                    maxTilt={8}
                    className={`reveal-stagger h-full ${
                      index % 2 === 1 ? 'sm:translate-y-3' : ''
                    }`}
                  >
                    <article
                      style={{ transitionDelay: `${index * 90}ms` }}
                      className="group relative h-full rounded-2xl p-[1px] bg-gradient-to-br from-slate-200/90 via-white to-electric/25 hover:from-electric/50 hover:via-violetaccent/40 hover:to-accent/50 shadow-glass hover:shadow-card-hover transition-all duration-300"
                    >
                      <div className="relative h-full rounded-[15px] bg-white/85 backdrop-blur-xl p-5 sm:p-6 overflow-hidden flex flex-col justify-between">
                        {/* Top Accent Gradient Line */}
                        <div
                          className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
                          aria-hidden="true"
                        />

                        {/* Subtle Decorative Corner Orb */}
                        <div
                          className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-tr from-electric/10 to-violetaccent/10 blur-xl group-hover:scale-125 transition-transform duration-500 pointer-events-none"
                          aria-hidden="true"
                        />

                        <div>
                          <div className="flex items-start justify-between gap-3 mb-4">
                            <div
                              className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center shadow-md group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300`}
                            >
                              <Icon className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${card.badgeClass}`}
                            >
                              {card.tag}
                            </span>
                          </div>

                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                            {card.eyebrow}
                          </p>
                          <h3 className="mt-1 font-display font-bold text-base sm:text-lg text-primary leading-snug">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {card.description}
                          </p>
                        </div>

                        {/* Subtle Depth Footer Accent */}
                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            Verified Profile Detail
                          </span>
                          <span className="font-mono text-primary/60 group-hover:text-electric transition-colors">
                            0{index + 1}
                          </span>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
