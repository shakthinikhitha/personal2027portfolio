/**
 * Consistent editorial header for portfolio sections with animated accent underline.
 */
export default function SectionHeader({ eyebrow, title, subtitle, light = false }) {
  return (
    <div className="max-w-2xl mb-12">
      <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-primary/10 bg-white/70 backdrop-blur-sm shadow-sm mb-4">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        </span>
        <span
          className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
            light ? 'text-primary' : 'text-primary'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </h2>

      <div
        className="mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-primary via-electric to-accent accent-underline"
        aria-hidden="true"
      />

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-300' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
