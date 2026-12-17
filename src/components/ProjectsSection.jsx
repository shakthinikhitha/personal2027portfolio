import { useState } from 'react';
import {
  Award,
  Building2,
  Check,
  ExternalLink,
  FolderGit2,
  Github,
  Lightbulb,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

function ProjectActionLinks({ project }) {
  const [notice, setNotice] = useState('');

  const showPlaceholderNotice = (label) => {
    setNotice(
      `${label} link placeholder for "${project.title}" — add the URL in src/data/portfolioData.js when ready.`
    );
    window.setTimeout(() => setNotice(''), 4500);
  };

  return (
    <div className="space-y-2 pt-4 border-t border-slate-200/80">
      <div className="flex flex-wrap items-center gap-3">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => showPlaceholderNotice('GitHub repository')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-primary text-xs sm:text-sm font-semibold border border-slate-200 transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub Repo (Placeholder)</span>
          </button>
        )}

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => showPlaceholderNotice('Live demo')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-rose-50 text-accent text-xs sm:text-sm font-semibold border border-accent/30 transition-colors"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Demo Unavailable</span>
          </button>
        )}
      </div>

      {notice && (
        <p
          role="status"
          className="text-xs text-primary bg-primary/5 border border-primary/15 rounded-lg px-3 py-2"
        >
          {notice}
        </p>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const { ref, isVisible } = useRevealOnScroll();
  const featuredProject = PROJECTS.find((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 bg-white border-y border-slate-200/70 overflow-hidden"
    >
      {/* Subtle Background Grid & Ambient Orbs */}
      <div className="absolute inset-0 bg-grid-slate opacity-60 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-24 left-0 w-96 h-96 rounded-full bg-electric/10 blur-3xl -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-12 right-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Featured Work"
          title="Projects Built for Real-World Workflows"
          subtitle="From internship application development at SraAI Enterprise Pvt. Ltd. to academic full-stack and interactive web projects."
        />

        {/* Featured Internship Project with Animated Gradient Border */}
        {featuredProject && (
          <div className="mb-10 rounded-[26px] p-[2px] bg-gradient-to-r from-electric via-violetaccent to-accent bg-[length:200%_200%] animate-gradient-pan shadow-card-hover">
            <article className="rounded-3xl bg-gradient-to-br from-surface-dark via-primary to-[#12204c] text-white p-6 sm:p-8 lg:p-10 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent/15 blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-electric/15 blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-accent to-rose-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Featured {featuredProject.type}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-slate-100">
                      <Building2 className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />
                      <span>{featuredProject.organization}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm border border-blue-300/25 text-xs font-mono font-medium text-blue-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {featuredProject.title}
                </h3>
                <p className="mt-3 text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl">
                  {featuredProject.overview}
                </p>

                <div className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="p-5 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/10 hover:border-electric/40 transition-colors">
                    <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-2">
                      <Lightbulb className="w-4 h-4" aria-hidden="true" />
                      <span>Problem Addressed</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {featuredProject.problem}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/10 hover:border-violetaccent/40 transition-colors">
                    <div className="flex items-center gap-2 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
                      <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                      <span>Key Features</span>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-200">
                      {featuredProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/10 hover:border-accent/40 transition-colors">
                    <div className="flex items-center gap-2 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-2">
                      <UserCheck className="w-4 h-4" aria-hidden="true" />
                      <span>My Contribution</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {featuredProject.contribution}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-300">
                    Developed during internship at{' '}
                    <strong className="text-white">{featuredProject.organization}</strong> (June 2026 – November 2026).
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-rose-300">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Internal Internship Project
                  </span>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Academic Projects Grid with Interactive 3D Tilt */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {secondaryProjects.map((project, index) => (
            <TiltCard key={project.id} maxTilt={5} className="reveal-stagger h-full">
              <article
                style={{ transitionDelay: `${index * 100}ms` }}
                className="group relative h-full rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-electric/25 hover:from-electric/45 hover:via-violetaccent/35 hover:to-accent/45 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="relative h-full rounded-[15px] bg-surface-light/95 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
                  <div
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-electric to-accent"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/15">
                        {project.type}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-mono font-medium text-primary shadow-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-primary tracking-tight group-hover:text-electric transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="mt-5 space-y-4">
                      <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">
                          Problem Addressed
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {project.problem}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                          Main Features
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {project.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <Check
                                className="w-4 h-4 text-accent shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-gradient-to-r from-primary/[0.04] to-electric/[0.05] border border-primary/15">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                          My Contribution
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {project.contribution}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <ProjectActionLinks project={project} />
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
