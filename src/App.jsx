import { MotionConfig } from 'framer-motion';
import { useMemo, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { profileData } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { AboutSection } from './sections/AboutSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => profileData.navLinks.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [isCheckingResume, setIsCheckingResume] = useState(false);
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const isHomeRoute = pathname === '/' || pathname === '/index.html';

  const handleResumeClick = async () => {
    setIsCheckingResume(true);
    try {
      const response = await fetch(profileData.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = profileData.resumePath;
        link.download = 'Darshan_Pramod_Ausarkar_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        setResumeModalOpen(true);
      }
    } catch {
      setResumeModalOpen(true);
    } finally {
      setIsCheckingResume(false);
    }
  };

  if (!isHomeRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFound
          onGoHome={() => {
            window.history.pushState({}, '', '/');
            setPathname('/');
          }}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-grid-pattern">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar
          activeId={activeId}
          theme={theme}
          onToggleTheme={toggleTheme}
          onResumeClick={handleResumeClick}
          isCheckingResume={isCheckingResume}
        />

        <main id="main-content" className="flex-1">
          <HeroSection
            onResumeClick={handleResumeClick}
            isCheckingResume={isCheckingResume}
            onSelectProject={setSelectedProject}
          />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <AboutSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />
        <BackToTop />

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
