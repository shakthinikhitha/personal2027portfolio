import { useState } from 'react';
import { Download, Eye, EyeOff, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function ResumeSection() {
  const { ref, isVisible } = useRevealOnScroll();
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section className="py-14 sm:py-20 bg-surface-light border-t border-slate-200/70">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="rounded-[26px] p-[2px] bg-gradient-to-r from-electric via-violetaccent to-accent shadow-card-hover">
          <div className="relative rounded-3xl bg-gradient-to-r from-primary via-[#182962] to-surface-dark text-white p-6 sm:p-10 overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-[0.18em] mb-2">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Curriculum Vitae</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Download or Preview My Resume
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                  Get the complete PDF copy of my resume containing my internship experience, academic projects, education, and technical skills.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-accent to-rose-600 hover:from-rose-500 hover:to-accent text-white text-sm font-semibold shadow-lg shadow-accent/25 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowPreview((prev) => !prev)}
                  aria-expanded={showPreview}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
                >
                  {showPreview ? (
                    <>
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                      <span>Hide Preview</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Preview Resume</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {showPreview && (
              <div className="relative z-10 mt-8 rounded-2xl overflow-hidden bg-white border border-white/20 shadow-inner">
                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-mono font-medium">{PROFILE.resumeFileName}</span>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFileName}
                    className="text-accent font-semibold hover:underline"
                  >
                    Direct Download
                  </a>
                </div>
                <object
                  data={PROFILE.resumePath}
                  type="application/pdf"
                  className="w-full h-[520px] sm:h-[640px]"
                  aria-label="Resume PDF Preview"
                >
                  <div className="p-8 text-center text-slate-700">
                    <p className="text-sm">
                      Inline PDF preview is not supported in this browser.
                    </p>
                    <a
                      href={PROFILE.resumePath}
                      download={PROFILE.resumeFileName}
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download PDF Instead</span>
                    </a>
                  </div>
                </object>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
