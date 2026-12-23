import { FileText, Mail, X } from 'lucide-react';
import { useEffect } from 'react';
import { LinkedInIcon } from './SocialIcons';
import { profileData } from '../data/profile';

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="surface-card rounded-2xl w-full max-w-md p-6 relative"
        style={{ backgroundColor: 'var(--bg-surface-solid)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl border focus-ring cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
          aria-label="Close resume notice"
        >
          <X className="w-4 h-4" />
        </button>

        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center border mb-4"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'rgba(99, 102, 241, 0.3)',
            color: 'var(--accent-primary)',
          }}
        >
          <FileText className="w-5 h-5" />
        </div>

        <h3 id="resume-modal-title" className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
          Resume PDF Not Uploaded Yet
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          This button is wired to <code className="px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-400">public/resume.pdf</code>. Place your latest ATS-friendly resume PDF at{' '}
          <code className="px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-400">public/resume.pdf</code> to enable one-click downloads.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${profileData.email}?subject=Resume%20Request%20-%20Darshan%20Ausarkar`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white focus-ring"
            style={{ background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)' }}
          >
            <Mail className="w-4 h-4" />
            <span>Request via Email</span>
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border focus-ring"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <LinkedInIcon className="w-4 h-4 text-sky-400" />
            <span>LinkedIn Profile</span>
          </a>
        </div>
      </div>
    </div>
  );
}
