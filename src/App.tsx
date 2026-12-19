/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useEffect, useState} from 'react';
import {HeroDeck} from './components/HeroDeck';
import {ContactModal, CvModal, ProjectPdfModal} from './components/Modals';
import {PortfolioFooter} from './components/PortfolioFooter';
import {PreloaderScreen} from './components/PreloaderScreen';
import {AboutView, DisciplineView} from './components/SubViews';
import {TopNav} from './components/TopNav';
import {UiUxDetailView, UiUxListView} from './components/UiUxViews';
import type {PortfolioSection, ProjectItem} from './data/portfolioData';
import {applySectionSeo} from './utils/seo';

export default function App() {
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState<PortfolioSection>('home');
  const [selectedUiUxProject, setSelectedUiUxProject] = useState<ProjectItem | null>(null);
  const [pdfProject, setPdfProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [revealStarted, setRevealStarted] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isInitialHeroBoot, setIsInitialHeroBoot] = useState(true);

  useEffect(() => {
    applySectionSeo(activeSection, selectedUiUxProject);
  }, [activeSection, selectedUiUxProject]);

  const handleNavigate = (section: PortfolioSection) => {
    setIsInitialHeroBoot(false);
    setSelectedUiUxProject(null);
    setActiveSection(section);
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleOpenUiUxProject = (project: ProjectItem) => {
    setSelectedUiUxProject(project);
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleBackToUiUx = () => {
    setSelectedUiUxProject(null);
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const pageTransitionKey =
    activeSection === 'uiux' && selectedUiUxProject
      ? `uiux-${selectedUiUxProject.id}`
      : activeSection;

  return (
    <div
      className={`relative min-h-screen bg-[#0D0D0D] text-[#F4F4F5] flex flex-col ${
        !preloaderDone ? 'h-screen overflow-hidden' : ''
      }`}
    >
      {/* Preloader Overlay: loads & decodes all portfolio visuals + fonts before revealing */}
      {!preloaderDone && (
        <PreloaderScreen
          onRevealStart={() => setRevealStarted(true)}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      {/* Full-viewport dark canvas with centered static orange spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0D0D0D]"
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[980px] w-[1240px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(242,101,34,0.18)_0%,rgba(234,88,12,0.08)_38%,rgba(90,46,20,0.02)_62%,transparent_76%)]"
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[560px] w-[700px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.24)_0%,rgba(242,101,34,0.10)_45%,transparent_74%)]"
        />
      </div>

      {revealStarted && (
        <div className="relative z-10 flex min-h-screen flex-col">
          <motion.div
            initial={prefersReduced ? false : {opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.48, ease: [0.16, 1, 0.3, 1]}}
            className="sticky top-0 z-40"
          >
            <TopNav
              activeSection={activeSection}
              onNavigate={handleNavigate}
              onOpenContact={() => setContactOpen(true)}
            />
          </motion.div>

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={pageTransitionKey}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.14, ease: [0.16, 1, 0.3, 1]}}
              >
                {activeSection === 'home' && (
                  <HeroDeck
                    startupAnimate={isInitialHeroBoot}
                    onSelectSection={handleNavigate}
                    onOpenContact={() => setContactOpen(true)}
                    onOpenCv={() => setCvOpen(true)}
                  />
                )}

                {activeSection === 'about' && (
                  <>
                    <AboutView
                      onOpenCv={() => setCvOpen(true)}
                      onOpenContact={() => setContactOpen(true)}
                    />
                    <PortfolioFooter
                      currentSection="about"
                      onSelectSection={handleNavigate}
                      onOpenCv={() => setCvOpen(true)}
                      onOpenContact={() => setContactOpen(true)}
                    />
                  </>
                )}

                {activeSection === 'uiux' && (
                  <>
                    {selectedUiUxProject ? (
                      <UiUxDetailView
                        project={selectedUiUxProject}
                        onBack={handleBackToUiUx}
                      />
                    ) : (
                      <UiUxListView onSelectProject={handleOpenUiUxProject} />
                    )}
                    <PortfolioFooter
                      currentSection="uiux"
                      onSelectSection={handleNavigate}
                      onOpenCv={() => setCvOpen(true)}
                      onOpenContact={() => setContactOpen(true)}
                    />
                  </>
                )}

                {(activeSection === 'mobile-web' || activeSection === 'ml') && (
                  <>
                    <DisciplineView
                      section={activeSection}
                      onReadPdf={(project) => setPdfProject(project)}
                    />
                    <PortfolioFooter
                      currentSection={activeSection}
                      onSelectSection={handleNavigate}
                      onOpenCv={() => setCvOpen(true)}
                      onOpenContact={() => setContactOpen(true)}
                    />
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      )}

      <ProjectPdfModal project={pdfProject} onClose={() => setPdfProject(null)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
