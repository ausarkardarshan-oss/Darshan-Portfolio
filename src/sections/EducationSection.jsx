import { Calendar, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { educationList } from '../data/education';

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Structured computer science foundation from secondary schooling through postgraduate studies in Computer Applications."
        />

        <div className="relative">
          {/* Vertical timeline line on medium+ screens */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-3 bottom-3 w-px"
            style={{ backgroundColor: 'var(--border-strong)' }}
          />

          <div className="grid grid-cols-1 gap-5">
            {educationList.map((edu, index) => {
              const isCurrent = edu.status === 'Current';
              return (
                <Reveal key={edu.id} delay={index * 0.06}>
                  <article className="relative md:pl-16">
                    {/* Timeline Node */}
                    <div
                      aria-hidden="true"
                      className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-xl items-center justify-center border"
                      style={{
                        backgroundColor: isCurrent ? 'var(--accent-soft)' : 'var(--bg-surface-solid)',
                        borderColor: isCurrent ? 'rgba(99, 102, 241, 0.5)' : 'var(--border-subtle)',
                        color: isCurrent ? 'var(--accent-primary)' : 'var(--text-muted)',
                      }}
                    >
                      <GraduationCap className="w-5 h-5" />
                    </div>

                    <div
                      className={`surface-card surface-card-hover rounded-2xl p-5 sm:p-6 ${
                        isCurrent ? 'border-indigo-500/40' : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                        <div className="flex items-start gap-3">
                          <div
                            className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                            style={{
                              backgroundColor: isCurrent ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                              borderColor: isCurrent ? 'rgba(99, 102, 241, 0.45)' : 'var(--border-subtle)',
                              color: isCurrent ? 'var(--accent-primary)' : 'var(--text-muted)',
                            }}
                          >
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <div>
                            <h3
                              className="text-lg sm:text-xl font-bold tracking-tight"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {edu.degree}
                            </h3>
                            <p
                              className="text-sm sm:text-base font-medium mt-0.5"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {edu.institution}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              backgroundColor: isCurrent ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                              borderColor: isCurrent ? 'rgba(99, 102, 241, 0.35)' : 'var(--border-subtle)',
                              color: isCurrent ? 'var(--accent-primary)' : 'var(--text-secondary)',
                            }}
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{edu.period}</span>
                          </span>

                          {edu.detail && (
                            <span
                              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border"
                              style={{
                                fontFamily: 'var(--font-mono)',
                                backgroundColor: 'rgba(6, 182, 212, 0.1)',
                                borderColor: 'rgba(6, 182, 212, 0.3)',
                                color: 'var(--accent-secondary)',
                              }}
                            >
                              {edu.detail}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
