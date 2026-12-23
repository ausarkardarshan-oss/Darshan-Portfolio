import { CheckCircle2, ExternalLink, FolderGit2, Layers, X } from 'lucide-react';
import { useEffect } from 'react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="surface-card rounded-2xl w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 relative"
        style={{ backgroundColor: 'var(--bg-surface-solid)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl border transition-colors hover:border-indigo-500/50 focus-ring cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
          aria-label="Close project details"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className="px-2.5 py-1 rounded-md text-xs font-semibold border"
              style={{
                fontFamily: 'var(--font-mono)',
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'rgba(99, 102, 241, 0.25)',
                color: 'var(--accent-primary)',
              }}
            >
              Project {project.order}
            </span>
            <span
              className="px-2.5 py-1 rounded-md text-xs font-medium border"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              {project.category}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-gradient">{project.subtitle}</p>
        </div>

        {/* Description & Overview */}
        <div className="mt-5 space-y-4">
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>

          <div
            className="rounded-xl p-4 border"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--accent-secondary)' }}>
              <Layers className="w-4 h-4" />
              <span>Architecture &amp; Repository Overview</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.architectureDetails.overview}
            </p>
            {project.architectureDetails.structureNote && (
              <p
                className="mt-2.5 text-xs leading-relaxed"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
              >
                {project.architectureDetails.structureNote}
              </p>
            )}
          </div>
        </div>

        {/* Implemented Capabilities */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-primary)' }}>
            Implemented Features &amp; Workflow
          </h4>
          <ul className="grid grid-cols-1 gap-2.5">
            {project.architectureDetails.implementedHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Full Feature Tags */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-primary)' }}>
            Core Modules
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.features.map((feature) => (
              <span
                key={feature}
                className="px-2.5 py-1 rounded-lg text-xs border"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-primary)' }}>
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-medium border"
                style={{
                  fontFamily: 'var(--font-mono)',
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'rgba(99, 102, 241, 0.25)',
                  color: 'var(--accent-primary)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-ring"
              style={{
                background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)',
              }}
            >
              <FolderGit2 className="w-4 h-4" />
              <span>View GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors hover:border-indigo-500/50 focus-ring"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors focus-ring cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
