import { ArrowRight, Check, Copy, Download, Mail, MapPin, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profileData } from '../data/profile';

export function HeroSection({ onResumeClick, isCheckingResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Subtle Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[46rem] h-[26rem] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.55) 0%, rgba(6,182,212,0.28) 55%, transparent 80%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability + Location Pills */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border"
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  borderColor: 'rgba(16, 185, 129, 0.28)',
                  color: '#10b981',
                }}
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {profileData.availabilityLabel}
              </span>

              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {profileData.location}
              </span>
            </div>

            <h1
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.12]"
              style={{ color: 'var(--text-primary)' }}
            >
              {profileData.fullName}
            </h1>

            <p className="mt-3 text-xl sm:text-2xl font-bold text-gradient">
              {profileData.title}
            </p>

            <p
              className="mt-5 text-base sm:text-lg leading-relaxed max-w-2xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {profileData.careerObjective}
            </p>

            {/* Primary CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white shadow-lg transition-all hover:opacity-95 hover:-translate-y-0.5 focus-ring"
                style={{
                  background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)',
                }}
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-all hover:-translate-y-0.5 focus-ring"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Contact Me</span>
              </a>

              <button
                type="button"
                onClick={onResumeClick}
                disabled={isCheckingResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-all hover:-translate-y-0.5 focus-ring cursor-pointer disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>{isCheckingResume ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>
            </div>

            {/* Social & Quick Copy Bar */}
            <div className="mt-8 pt-6 border-t flex flex-wrap items-center gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors hover:border-indigo-500/50 focus-ring"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors hover:border-indigo-500/50 focus-ring"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <LinkedInIcon className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors hover:border-indigo-500/50 focus-ring cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: copiedEmail ? '#10b981' : 'var(--text-secondary)',
                }}
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedEmail ? 'Email Copied' : profileData.email}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Developer Architecture Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card rounded-2xl overflow-hidden">
              {/* Window Top Bar */}
              <div
                className="flex items-center justify-between px-4 py-3 border-b"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'rgba(15, 23, 42, 0.35)' }}
              >
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
                >
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>developer.profile.js</span>
                </div>
                <span className="w-10" aria-hidden="true" />
              </div>

              {/* Code Content */}
              <div
                className="p-5 sm:p-6 text-xs sm:text-[13px] leading-6 overflow-x-auto"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}
              >
                <pre className="m-0">
                  <code>
                    <span className="text-indigo-400">const</span>{' '}
                    <span className="text-cyan-400">developer</span>{' '}
                    <span style={{ color: 'var(--text-muted)' }}>=</span> {'{\n'}
                    {'  '}name:{' '}
                    <span className="text-emerald-400">&quot;Darshan Pramod Ausarkar&quot;</span>,{'\n'}
                    {'  '}role:{' '}
                    <span className="text-emerald-400">&quot;Full Stack Developer&quot;</span>,{'\n'}
                    {'  '}education:{' '}
                    <span className="text-emerald-400">&quot;MCA (MET IOM) · Expected 2027&quot;</span>,{'\n'}
                    {'  '}location:{' '}
                    <span className="text-emerald-400">&quot;Nashik, Maharashtra, India&quot;</span>,{'\n'}
                    {'  '}stack: {'{\n'}
                    {'    '}frontend: [<span className="text-amber-300">&quot;React.js&quot;</span>, <span className="text-amber-300">&quot;Bootstrap&quot;</span>],{'\n'}
                    {'    '}backend: [<span className="text-amber-300">&quot;Node.js&quot;</span>, <span className="text-amber-300">&quot;Django&quot;</span>, <span className="text-amber-300">&quot;Laravel&quot;</span>],{'\n'}
                    {'    '}databases: [<span className="text-amber-300">&quot;MySQL&quot;</span>, <span className="text-amber-300">&quot;MongoDB&quot;</span>, <span className="text-amber-300">&quot;SQLite&quot;</span>],{'\n'}
                    {'    '}aiAndQa: [<span className="text-amber-300">&quot;YOLO&quot;</span>, <span className="text-amber-300">&quot;OpenCV&quot;</span>, <span className="text-amber-300">&quot;Playwright&quot;</span>],{'\n'}
                    {'  }'},{'\n'}
                    {'  '}openToOpportunities:{' '}
                    <span className="text-indigo-400">true</span>{'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>

              {/* Quick Anchor Jump Bar */}
              <div
                className="px-5 py-3.5 border-t flex flex-wrap items-center justify-between gap-2 text-xs"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--accent-soft)' }}
              >
                <span style={{ color: 'var(--text-secondary)' }}>
                  7 Featured GitHub Repositories
                </span>
                <a
                  href="#education"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('education');
                  }}
                  className="font-semibold text-indigo-400 hover:underline focus-ring rounded"
                >
                  Explore Education &amp; Work →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
