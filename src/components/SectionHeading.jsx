import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <Reveal className={`mb-10 md:mb-12 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium tracking-wider uppercase mb-3 border ${
          isCentered ? 'mx-auto' : ''
        }`}
        style={{
          fontFamily: 'var(--font-mono)',
          backgroundColor: 'var(--accent-soft)',
          borderColor: 'rgba(99, 102, 241, 0.25)',
          color: 'var(--accent-primary)',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2
        className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
