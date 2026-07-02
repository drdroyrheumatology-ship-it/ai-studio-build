/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import TopHero from './components/TopHero';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import LoadingScreen from './components/LoadingScreen';
import { fetchCmsConfigFromFirestore, getCmsConfig } from './lib/cmsState';

// Lazy load heavy components
const Hero = lazy(() => import('./components/Hero'));
const ProceduralSkills = lazy(() => import('./components/ProceduralSkills'));
const AreasOfExpertise = lazy(() => import('./components/AreasOfExpertise'));
const Publications = lazy(() => import('./components/Publications'));
const AcademicContributions = lazy(() => import('./components/AcademicContributions'));
const Awards = lazy(() => import('./components/Awards'));
const MembershipsAndAffiliations = lazy(() => import('./components/MembershipsAndAffiliations'));
const Contact = lazy(() => import('./components/Contact'));
const ConsultationModal = lazy(() => import('./components/ConsultationModal'));
const AppointmentsListModal = lazy(() => import('./components/AppointmentsListModal'));

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAppointmentsListOpen, setIsAppointmentsListOpen] = useState(false);
  const [appointmentsCount, setAppointmentsCount] = useState(0);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [isLoading, setIsLoading] = useState(true);

  const updateAppointmentsCount = () => {
    const list = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointmentsCount(list.length);
  };

  useEffect(() => {
    updateAppointmentsCount();
    
    let active = true;

    async function loadData() {
      try {
        // 1. Fetch CMS configuration from Firestore on mount
        const config = await fetchCmsConfigFromFirestore();
        
        // 2. Extract image URLs to preload
        const currentConfig = config || getCmsConfig();
        const imagesToPreload: string[] = [];
        if (currentConfig.heroPhoto) imagesToPreload.push(currentConfig.heroPhoto);
        if (currentConfig.aboutPhoto) imagesToPreload.push(currentConfig.aboutPhoto);
        if (currentConfig.logoUrl) imagesToPreload.push(currentConfig.logoUrl);
        
        // Preload first few publication images for smooth initial render
        if (currentConfig.publicationsList && Array.isArray(currentConfig.publicationsList)) {
          currentConfig.publicationsList.slice(0, 3).forEach((pub) => {
            if (pub.imageUrl) imagesToPreload.push(pub.imageUrl);
          });
        }

        // 3. Preload all selected images in parallel
        await Promise.all(
          imagesToPreload.map((url) => {
            return new Promise<void>((resolve) => {
              const img = new Image();
              img.src = url;
              img.referrerPolicy = "no-referrer";
              img.onload = () => resolve();
              img.onerror = () => resolve(); // Always resolve so we don't block app start
            });
          })
        );
      } catch (error) {
        console.error('Error preloading CMS resources:', error);
      } finally {
        if (active) {
          // Keep the beautiful immunology loading animation visible for at least 1.5 seconds for premium UX
          setTimeout(() => {
            setIsLoading(false);
          }, 1500);
        }
      }
    }

    loadData();
    
    // Listen for storage changes in case of cross-tab actions
    const handleStorageChange = () => {
      updateAppointmentsCount();
    };
    window.addEventListener('storage', handleStorageChange);

    // Listen for client-side navigation routing
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      setCurrentHash(window.location.hash);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      active = false;
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (path: string) => {
    if (path.startsWith('#')) {
      window.location.hash = path;
      setCurrentHash(path);
    } else {
      window.history.pushState({}, '', path);
      setCurrentPath(window.location.pathname);
      setCurrentHash(window.location.hash);
    }
  };

  if (currentHash === '#admin' || currentPath === '/admin') {
    return (
      <AdminPanel
        onBackToSite={() => navigateTo('/')}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-white">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999]"
          >
            <LoadingScreen />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative min-h-screen"
      >
        {/* Navigation Header */}
        <Header
          onOpenConsultation={() => setIsConsultationOpen(true)}
          onOpenAppointmentsList={() => setIsAppointmentsListOpen(true)}
          appointmentsCount={appointmentsCount}
        />

        {/* Main Sections */}
        <main className="relative">
          <TopHero onOpenConsultation={() => setIsConsultationOpen(true)} />
          <Suspense fallback={
            <div className="py-24 text-center text-slate-400 font-sans text-sm animate-pulse">
              Loading...
            </div>
          }>
            <Hero />
            <ProceduralSkills />
            <AreasOfExpertise />
            <Publications />
            <AcademicContributions />
            <Awards />
            <MembershipsAndAffiliations />
            <Contact />
          </Suspense>
        </main>

        {/* Footer & Floating Helpers */}
        <Footer />

        {/* Modals & Dialogs */}
        <Suspense fallback={null}>
          <ConsultationModal
            isOpen={isConsultationOpen}
            onClose={() => setIsConsultationOpen(false)}
            onBookingSuccess={updateAppointmentsCount}
          />

          <AppointmentsListModal
            isOpen={isAppointmentsListOpen}
            onClose={() => setIsAppointmentsListOpen(false)}
            onUpdate={updateAppointmentsCount}
          />
        </Suspense>
      </motion.div>
    </div>
  );
}
