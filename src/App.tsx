import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import WelcomingHero from './components/WelcomingHero';
import ProjectsGallery from './components/ProjectsGallery';
import ProjectModal from './components/ProjectModal';
import SkillsSection from './components/SkillsSection';
import CertificatesAchievements from './components/CertificatesAchievements';
import ExperienceEducation from './components/ExperienceEducation';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';
import { Project } from './types';

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      const yOffset = -80;
      const y = contactElem.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleExploreProjects = () => {
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      const yOffset = -80;
      const y = projectsElem.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#08090d] text-zinc-900 dark:text-zinc-100 selection:bg-zinc-300 selection:text-zinc-950 dark:selection:bg-zinc-700/50 dark:selection:text-white relative transition-colors duration-200">
      
      {/* Sticky Minimal Navigation */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
      />

      {/* Main Content */}
      <main className="relative">
        {/* Welcoming Landing Section with Big Name & Eager Agentic Vision */}
        <WelcomingHero
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={handleOpenContact}
          onExploreProjects={handleExploreProjects}
        />

        <ProjectsGallery
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <SkillsSection />

        <CertificatesAchievements />

        <ExperienceEducation />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Interactive Project Case Study & Agent Simulation Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Printable Digital CV Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}

