import { Check, Copy, ExternalLink, Terminal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { certificationsList } from '../data/certifications';
import { educationList } from '../data/education';
import { profileData } from '../data/profile';
import { projectsList } from '../data/projects';
import { skillCategories } from '../data/skills';

const TABS = [
  { id: 'profile', label: 'profile.js' },
  { id: 'stack', label: 'stack.json' },
  { id: 'projects', label: 'projects.js' },
];

export function DeveloperCodeCard({ onSelectProject, onExploreEducation }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [copied, setCopied] = useState(false);

  const mca = educationList.find((e) => e.id === 'mca');
  const bca = educationList.find((e) => e.id === 'bca');

  const profilePayload = useMemo(
    () => ({
      name: profileData.fullName,
      role: profileData.title,
      location: profileData.location,
      education: {
        current: mca ? `${mca.degree} · ${mca.institution} (${mca.period})` : '',
        completed: bca ? `${bca.degree} · ${bca.period} · ${bca.detail}` : '',
      },
      focus: ['Full Stack Web Apps', 'AI & Computer Vision', 'REST APIs'],
      githubRepos: projectsList.length,
      certifications: certificationsList.length,
      openToOpportunities: true,
    }),
    [mca, bca]
  );

  const stackPayload = useMemo(
    () =>
      Object.fromEntries(
        skillCategories.map((cat) => [cat.id, cat.items])
      ),
    []
  );

  const copyText = useMemo(() => {
    if (activeTab === 'profile') {
      return `const developer = ${JSON.stringify(profilePayload, null, 2)};`;
    }
    if (activeTab === 'stack') {
      return JSON.stringify(stackPayload, null, 2);
    }
    const compactProjects = projectsList.map((p) => ({
      order: p.order,
      name: p.name,
      stack: p.technologies,
      github: p.githubUrl,
    }));
    return `const featuredProjects = ${JSON.stringify(compactProjects, null, 2)};`;
  }, [activeTab, profilePayload, stackPayload]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="group/card relative rounded-2xl overflow-hidden code-card-surface">
      {/* Subtle top accent highlight that intensifies on hover */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 opacity-65 group-hover/card:opacity-100 transition-opacity duration-300"
      />

      {/* Window Top Bar with Tabs & Copy */}
      <div
        className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b"
        style={{
          borderColor: 'rgba(148, 163, 184, 0.16)',
          backgroundColor: 'rgba(20, 30, 56, 0.85)',
        }}
      >
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>

        {/* File Tabs */}
        <div
          className="flex items-center gap-1 overflow-x-auto"
          role="tablist"
          aria-label="Developer profile code tabs"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-ring ${
                  isActive
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/35'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Terminal className="w-3 h-3 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium border border-slate-700/80 text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors shrink-0 cursor-pointer focus-ring"
          style={{ fontFamily: 'var(--font-mono)' }}
          aria-label={`Copy ${activeTab} snippet`}
          title="Copy code snippet"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Tab Body */}
      <div
        className="p-5 sm:p-6 text-xs sm:text-[13px] leading-6 overflow-x-auto text-slate-200 min-h-[300px]"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {activeTab === 'profile' && (
          <pre className="m-0">
            <code>
              <span className="text-indigo-400">const</span>{' '}
              <span className="text-cyan-300">developer</span>{' '}
              <span className="text-slate-400">=</span> {'{\n'}
              {'  '}name: <span className="text-emerald-400">&quot;{profilePayload.name}&quot;</span>,{'\n'}
              {'  '}role: <span className="text-emerald-400">&quot;{profilePayload.role}&quot;</span>,{'\n'}
              {'  '}location: <span className="text-emerald-400">&quot;{profilePayload.location}&quot;</span>,{'\n'}
              {'  '}education: {'{\n'}
              {'    '}current: <span className="text-amber-300">&quot;{profilePayload.education.current}&quot;</span>,{'\n'}
              {'    '}completed: <span className="text-amber-300">&quot;{profilePayload.education.completed}&quot;</span>{'\n'}
              {'  }'},{'\n'}
              {'  '}focus: [<span className="text-amber-300">&quot;Full Stack&quot;</span>, <span className="text-amber-300">&quot;AI &amp; CV&quot;</span>, <span className="text-amber-300">&quot;REST APIs&quot;</span>],{'\n'}
              {'  '}githubRepos: <span className="text-cyan-300">{profilePayload.githubRepos}</span>,{'\n'}
              {'  '}certifications: <span className="text-cyan-300">{profilePayload.certifications}</span>,{'\n'}
              {'  '}openToOpportunities: <span className="text-indigo-400">true</span>{'\n'}
              {'}'};
            </code>
          </pre>
        )}

        {activeTab === 'stack' && (
          <pre className="m-0">
            <code>
              {'{\n'}
              {skillCategories.map((cat, idx) => (
                <span key={cat.id}>
                  {'  '}
                  <span className="text-cyan-300">&quot;{cat.id}&quot;</span>:{' ['}
                  {cat.items.map((item, i) => (
                    <span key={item}>
                      <span className="text-amber-300">&quot;{item}&quot;</span>
                      {i < cat.items.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                  {']'}
                  {idx < skillCategories.length - 1 ? ',' : ''}
                  {'\n'}
                </span>
              ))}
              {'}'}
            </code>
          </pre>
        )}

        {activeTab === 'projects' && (
          <div>
            <p className="text-[11px] text-slate-400 mb-2">
              {'// Click any project to inspect architecture & features'}
            </p>
            <ul className="space-y-1.5">
              {projectsList.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(project)}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-indigo-500/20 border border-transparent hover:border-cyan-400/35 transition-colors flex items-center justify-between gap-2 group/row cursor-pointer focus-ring"
                  >
                    <span className="truncate">
                      <span className="text-indigo-400">{project.order}</span>
                      <span className="text-slate-500"> · </span>
                      <span className="text-emerald-300 group-hover/row:text-white transition-colors">
                        {project.name}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-cyan-400 shrink-0">
                      <span>{project.technologies[0]}</span>
                      <ExternalLink className="w-3 h-3 opacity-70 group-hover/row:opacity-100" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Quick Anchor Jump Bar */}
      <div
        className="px-5 py-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{
          borderColor: 'rgba(148, 163, 184, 0.16)',
          background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.18) 0%, rgba(6, 182, 212, 0.14) 100%)',
        }}
      >
        <span className="text-slate-300">
          {projectsList.length} Featured GitHub Repositories
        </span>
        <a
          href="#education"
          onClick={(e) => {
            e.preventDefault();
            onExploreEducation?.();
          }}
          className="font-semibold text-indigo-300 hover:text-cyan-300 hover:underline focus-ring rounded"
        >
          Explore Education &amp; Work →
        </a>
      </div>
    </div>
  );
}
