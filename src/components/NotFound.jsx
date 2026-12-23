import { ArrowLeft } from 'lucide-react';
import { BrandLogo } from './Navbar';

export function NotFound({ onGoHome }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-grid-pattern">
      <div className="surface-card rounded-2xl p-8 sm:p-10 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <BrandLogo />
        </div>
        <p
          className="text-sm font-semibold uppercase tracking-widest text-gradient"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Error 404
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          The route you requested does not exist on this portfolio. Return to the main page to view education, skills, and projects.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white focus-ring cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </div>
  );
}
