import { useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Profile3DVisual from './Profile3DVisual';

export default function HeroSection() {
  const [linkNotice, setLinkNotice] = useState('');

  const handlePlaceholderLink = (platform) => {
    setLinkNotice(
      `${platform} profile URL placeholder — update VITE_${platform.toUpperCase()}_URL or portfolioData.js once available.`
    );
    window.setTimeout(() => setLinkNotice(''), 4500);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-surface-dark via-primary to-[#101c46] text-white"
    >
      {/* Architectural Dark Grid + Layered Ambient Orbs */}
      <div className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-electric/15 blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 left-1/2 w-[380px] h-[380px] rounded-full bg-violetaccent/15 blur-3xl -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-accent/15 blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle Floating 3D Translucent Glass Accent */}
      <div
        className="hidden lg:block absolute bottom-12 right-12 w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm rotate-12 animate-float-reverse pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium text-slate-100 shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>BCA Undergraduate &bull; Class of {PROFILE.expectedGraduation}</span>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-medium text-rose-300 tracking-wide">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                {PROFILE.fullName}
              </h1>
              <p className="text-xl sm:text-2xl font-display font-semibold text-slate-200">
                <span className="bg-gradient-to-r from-white via-blue-200 to-rose-200 bg-clip-text text-transparent">
                  {PROFILE.title}
                </span>
                <span className="text-accent">.</span>
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {PROFILE.heroSummary}
            </p>

            {/* Quick Recruiter Metadata */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-sm text-slate-200 pt-1">
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-rose-400" aria-hidden="true" />
                <span>
                  {PROFILE.college} (CGPA: {PROFILE.cgpa})
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-300" aria-hidden="true" />
                <span>Interned at SraAI Enterprise Pvt. Ltd.</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent to-[#d62839] hover:from-[#eb4552] hover:to-accent text-white font-semibold text-sm sm:text-base shadow-lg shadow-accent/30 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-md text-white border border-white/20 hover:border-blue-300/40 font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Download className="w-4 h-4 text-rose-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social / Profile Links */}
            <div className="pt-2 flex flex-col items-center lg:items-start gap-2">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                {PROFILE.githubUrl ? (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Shakthi Nikhitha V GitHub profile"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-sm text-slate-200 transition-all hover:-translate-y-0.5"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderLink('GitHub')}
                    aria-label={PROFILE.githubPlaceholderLabel}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-dashed border-white/25 text-sm text-slate-300 transition-colors"
                  >
                    <Github className="w-4 h-4 text-slate-300" aria-hidden="true" />
                    <span>GitHub</span>
                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-rose-300">
                      Pending
                    </span>
                  </button>
                )}

                {PROFILE.linkedinUrl ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Shakthi Nikhitha V LinkedIn profile"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-sm text-slate-200 transition-all hover:-translate-y-0.5"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlaceholderLink('LinkedIn')}
                    aria-label={PROFILE.linkedinPlaceholderLabel}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-dashed border-white/25 text-sm text-slate-300 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-slate-300" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-rose-300">
                      Pending
                    </span>
                  </button>
                )}
              </div>

              {linkNotice && (
                <p
                  role="status"
                  className="text-xs text-rose-200 bg-white/10 border border-rose-400/30 rounded-lg px-3 py-1.5"
                >
                  {linkNotice}
                </p>
              )}
            </div>
          </div>

          {/* Right 3D Profile Visual Column */}
          <div className="lg:col-span-5 flex justify-center">
            <Profile3DVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
