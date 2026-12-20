import { useRef, useState } from 'react';
import { Code2, Database, Layers, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Interactive 3D-style profile visual stage featuring Midnight Blue, Electric Blue,
 * Soft Purple & Vibrant Red rim lighting, orbital 3D rings, mouse-tracked perspective
 * parallax across the card and floating badges, and gentle continuous badge float.
 */
export default function Profile3DVisual() {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, offsetX: 0, offsetY: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (event) => {
    if (typeof window === 'undefined') return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 12).toFixed(2)),
      rotateY: Number((x * 12).toFixed(2)),
      offsetX: Number((x * 14).toFixed(2)),
      offsetY: Number((y * 14).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, offsetX: 0, offsetY: 0 });
  };

  return (
    <div className="relative flex items-center justify-center py-6 sm:py-10">
      {/* Ambient Midnight Blue, Electric Blue, Soft Purple & Vibrant Red Studio Aura */}
      <div
        className="absolute -inset-6 rounded-full bg-gradient-to-tr from-electric/45 via-violetaccent/25 to-accent/45 blur-3xl opacity-80 animate-pulse-soft pointer-events-none"
        aria-hidden="true"
      />

      {/* Orbital 3D Ring Accents Behind Portrait */}
      <div
        className="hidden sm:block absolute w-[365px] h-[365px] rounded-full border border-dashed border-electric/30 animate-spin-slow pointer-events-none"
        aria-hidden="true"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-electric shadow-md shadow-electric/50" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent shadow-md shadow-accent/50" />
      </div>

      {/* Interactive 3D Stage */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="perspective-1000 relative w-72 sm:w-80 md:w-[348px]"
      >
        <div
          style={{
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          }}
          className="preserve-3d transition-transform duration-300 ease-out will-change-transform relative rounded-3xl p-[2px] bg-gradient-to-br from-electric/75 via-violetaccent/45 to-accent/80 shadow-glow"
        >
          {/* Main 3D Card Body */}
          <div className="relative rounded-[22px] bg-gradient-to-b from-[#15214a] via-[#0f172a] to-[#0a1024] p-4 sm:p-5 overflow-hidden border border-white/10">
            {/* Subtle Architectural Dot Backdrop */}
            <div
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.38) 1px, transparent 0)',
                backgroundSize: '18px 18px',
              }}
              aria-hidden="true"
            />

            {/* Rim Lighting Accents */}
            <div
              className="absolute -top-14 -left-14 w-40 h-40 rounded-full bg-electric/35 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute top-1/2 -right-12 w-32 h-32 rounded-full bg-violetaccent/25 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-14 -right-14 w-40 h-40 rounded-full bg-accent/40 blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Status Bar inside 3D Frame with subtle parallax + float */}
            <div
              style={{
                transform: `translate3d(${(tilt.offsetX * 0.35).toFixed(2)}px, ${(tilt.offsetY * 0.35).toFixed(2)}px, 16px)`,
              }}
              className="relative z-10 flex items-center justify-between mb-3.5 transition-transform duration-300 ease-out will-change-transform"
            >
              <span className="animate-badge-float inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-slate-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                Open to Opportunities
              </span>
              <span className="font-mono text-[11px] font-semibold text-rose-300 tracking-wider px-2 py-0.5 rounded-md bg-white/5 border border-white/10">
                BCA &apos;27
              </span>
            </div>

            {/* 3D Portrait Container */}
            <div className="relative z-10 aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-primary/80 to-surface-dark border border-white/20 shadow-inner animate-float-slow">
              {!imgError ? (
                <img
                  src={PROFILE.avatarPath}
                  alt="Shakthi Nikhitha V — Aspiring Software Developer profile photograph"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-primary via-surface-dark to-primary-light">
                  <div className="w-24 h-24 rounded-2xl bg-white/10 border border-accent/60 flex items-center justify-center mb-3 shadow-lg">
                    <span className="font-display font-bold text-3xl text-white">
                      {PROFILE.initials}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white">{PROFILE.fullName}</p>
                  <p className="text-xs text-slate-300 mt-1">{PROFILE.title}</p>
                </div>
              )}

              {/* Subtle Glass Highlight Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Bottom Tech Strip */}
            <div className="relative z-10 mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-slate-200">
              <div className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                <span>Python &amp; Flask</span>
              </div>
              <span className="text-white/25" aria-hidden="true">|</span>
              <div className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
                <span>React.js</span>
              </div>
              <span className="text-white/25" aria-hidden="true">|</span>
              <div className="flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
                <span>SQL</span>
              </div>
            </div>
          </div>

          {/* Floating Dimensional Badge (Bottom Left) — Parallax wrapper + Continuous Float */}
          <div
            style={{
              transform: `translate3d(${(tilt.offsetX * 0.9).toFixed(2)}px, ${(tilt.offsetY * 0.9).toFixed(2)}px, 34px)`,
            }}
            className="hidden sm:block absolute -left-6 bottom-14 transition-transform duration-300 ease-out will-change-transform"
          >
            <div className="animate-badge-float flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/95 text-primary shadow-card border border-slate-200/80 backdrop-blur-md">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/15 to-rose-100 text-accent flex items-center justify-center">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Internship
                </p>
                <p className="text-xs font-bold text-primary">SraAI Enterprise</p>
              </div>
            </div>
          </div>

          {/* Floating Dimensional Badge (Top Right) — Parallax wrapper + Continuous Float */}
          <div
            style={{
              transform: `translate3d(${(-tilt.offsetX * 0.75).toFixed(2)}px, ${(tilt.offsetY * 0.75).toFixed(2)}px, 28px)`,
            }}
            className="hidden sm:block absolute -right-5 top-16 transition-transform duration-300 ease-out will-change-transform"
          >
            <div className="animate-badge-float-alt flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-dark/90 text-white shadow-lg border border-electric/35 backdrop-blur-md">
              <span className="w-7 h-7 rounded-lg bg-electric/20 text-blue-300 flex items-center justify-center">
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] font-medium text-slate-300">Focus Stack</p>
                <p className="text-xs font-semibold text-white">Full-Stack Web</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
