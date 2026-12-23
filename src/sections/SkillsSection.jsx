import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { skillCategories } from '../data/skills';

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, Frameworks & Tools"
          subtitle="Technologies I work with across frontend interfaces, backend services, relational & NoSQL databases, and modern developer workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.iconName] || Code2;
            const isWide = index === skillCategories.length - 1 && skillCategories.length % 3 === 2;

            return (
              <Reveal
                key={category.id}
                delay={index * 0.05}
                className={isWide ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <div className="surface-card surface-card-hover rounded-2xl p-6 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'rgba(99, 102, 241, 0.25)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3
                      className="text-lg font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {category.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                    {category.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors hover:border-indigo-500/45"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          backgroundColor: 'var(--bg-secondary)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
