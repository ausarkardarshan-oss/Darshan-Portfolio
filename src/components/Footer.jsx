import { ArrowUp, Mail } from 'lucide-react';
import { BrandLogo } from '../components/Navbar';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profileData } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <BrandLogo />
          <div>
            <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {profileData.fullName}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              © {CURRENT_YEAR} {profileData.fullName}. All rights reserved.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border transition-colors hover:border-indigo-500/50 focus-ring"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            aria-label="GitHub Profile"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border transition-colors hover:border-indigo-500/50 focus-ring"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon className="w-4 h-4 text-sky-400" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="p-2.5 rounded-xl border transition-colors hover:border-indigo-500/50 focus-ring"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            aria-label="Email Darshan"
          >
            <Mail className="w-4 h-4 text-indigo-400" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors hover:border-indigo-500/50 focus-ring cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
