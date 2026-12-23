import { ExternalLink, Eye, FolderGit2, Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { projectCategories, projectsList } from '../data/projects';

export function ProjectsSection({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projectsList.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!query) return true;
      const searchable = [
        project.name,
        project.subtitle,
        project.description,
        project.category,
        ...project.technologies,
        ...project.features,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="GitHub Projects & Engineering Work"
          subtitle="Full stack web applications, AI-powered tooling, computer vision pipelines, and database-driven systems built with clean code."
        />

        {/* Filter & Search Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all focus-ring cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    borderColor: active ? 'rgba(99, 102, 241, 0.45)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech or project..."
              aria-label="Search projects"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm border focus-ring"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md hover:opacity-80 cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center">
            <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              No matching projects found
            </p>
            <p className="mt-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
              Try clearing your search query or switching back to All projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)' }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-md border"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'rgba(99, 102, 241, 0.25)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      #{project.order}
                    </span>

                    <span
                      className="text-xs font-medium px-2.5 py-1 rounded-md border"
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
                    className="text-xl font-bold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.name}
                  </h3>

                  <p
                    className="mt-2.5 text-sm sm:text-[15px] leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.description}
                  </p>

                  {/* Main Features */}
                  <div className="mt-4">
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Key Features
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                      {project.features.slice(0, 6).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs sm:text-[13px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {project.features.length > 6 && (
                      <p className="mt-1.5 text-xs font-medium text-indigo-400">
                        +{project.features.length - 6} more capabilities in Project Details
                      </p>
                    )}
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-medium border"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          backgroundColor: 'var(--bg-secondary)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div
                  className="mt-6 pt-4 border-t flex flex-wrap items-center gap-2.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors hover:border-indigo-500/50 focus-ring"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <FolderGit2 className="w-4 h-4 text-indigo-400" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                  </a>

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors hover:border-cyan-500/50 focus-ring"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--accent-secondary)',
                      }}
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-ring cursor-pointer ml-auto"
                    style={{
                      background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)',
                    }}
                  >
                    <Eye className="w-4 h-4" />
                    <span>Project Details</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
