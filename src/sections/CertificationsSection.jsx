import { Award, BarChart3, Cpu, GitBranch, Layers } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { certificationsList } from '../data/certifications';

const certIconMap = {
  BarChart3,
  Layers,
  Cpu,
  GitBranch,
};

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Credentials & Coursework"
          subtitle="Focused technical certifications strengthening fundamentals in full stack development, business intelligence, C++, and data structures."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {certificationsList.map((cert, index) => {
            const Icon = certIconMap[cert.iconName] || Award;
            return (
              <Reveal key={cert.id} delay={index * 0.05}>
                <div className="surface-card surface-card-hover rounded-2xl p-6 flex items-start gap-4 h-full">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'rgba(99, 102, 241, 0.28)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Award className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      <span
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-secondary)' }}
                      >
                        Certification
                      </span>
                    </div>
                    <h3
                      className="text-lg font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {cert.focus}
                    </p>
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
