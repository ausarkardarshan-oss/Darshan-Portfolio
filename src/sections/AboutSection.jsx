import { Compass, Sparkles, Target, Terminal } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';

export function AboutSection() {
  const coreHighlights = ['React.js', 'Node.js', 'Express.js', 'Python', 'Django', 'PHP', 'Laravel', 'MySQL', 'MongoDB', 'SQLite'];

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Developer Mindset & Career Focus"
          subtitle="Bridging strong academic foundations in Computer Applications with practical full stack and AI engineering projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                    Who I Am
                  </h3>
                </div>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {profileData.aboutDetails.introduction}
                </p>
              </div>

              <div className="pt-5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center gap-2.5 mb-3">
                  <Target className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                    Career Goals
                  </h3>
                </div>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {profileData.aboutDetails.goals}
                </p>
              </div>

              <div className="pt-5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center gap-2.5 mb-3">
                  <Terminal className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Technologies I Work With
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {coreHighlights.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium border"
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
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-8 h-full">
              <div className="flex items-center gap-2.5 mb-5">
                <Compass className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  Development Interests
                </h3>
              </div>

              <ul className="space-y-4">
                {profileData.aboutDetails.interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-start gap-3 p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-400 shrink-0 mt-0.5"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {interest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
