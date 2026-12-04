import { useCallback, useState } from 'react';
import { AttorneyAndLocationSection } from './components/AttorneyAndLocationSection';
import { CasesArchiveSection } from './components/CasesArchiveSection';
import { FooterAndQuickBar } from './components/FooterAndQuickBar';
import { HeroSection } from './components/HeroSection';
import { LegalColumnsSection } from './components/LegalColumnsSection';
import { Navbar } from './components/Navbar';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { ProcessSection } from './components/ProcessSection';
import { AdminAuthModal } from './components/admin/AdminAuthModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { CmsProvider, useCms } from './context/CmsContext';
import { useThemeAndSeoSync } from './hooks/useThemeAndSeoSync';
import type { CaseCategory } from './types/cms';

function LawFirmApplication() {
  const { data } = useCms();
  const [preselectedCaseType, setPreselectedCaseType] = useState<string | undefined>(
    undefined
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  // Sync live custom CSS variables (colors/fonts) & dynamic <head> SEO tags
  useThemeAndSeoSync(data.theme, data.seo, data.content, data.social);

  const scrollToConsult = useCallback(() => {
    const el = document.getElementById('consult');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCategoryConsult = useCallback(
    (category: CaseCategory) => {
      setPreselectedCaseType(category);
      scrollToConsult();
    },
    [scrollToConsult]
  );

  const handleOpenAdmin = useCallback(() => {
    if (isAdminAuthenticated) {
      setAdminOpen(true);
    } else {
      setAuthModalOpen(true);
    }
  }, [isAdminAuthenticated]);

  const handleAuthenticated = useCallback(() => {
    setIsAdminAuthenticated(true);
    setAuthModalOpen(false);
    setAdminOpen(true);
  }, []);

  const handleLogout = useCallback(() => {
    setIsAdminAuthenticated(false);
    setAdminOpen(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigateConsult={scrollToConsult} />

      <main className="flex-1">
        <HeroSection onNavigateConsult={scrollToConsult} />
        <ProcessSection />
        <PracticeAreasSection onSelectCategoryConsult={handleSelectCategoryConsult} />
        <CasesArchiveSection onSelectCategoryConsult={handleSelectCategoryConsult} />
        <LegalColumnsSection onNavigateConsult={scrollToConsult} />
        <AttorneyAndLocationSection preselectedCaseType={preselectedCaseType} />
      </main>

      <FooterAndQuickBar
        onOpenAdmin={handleOpenAdmin}
        onNavigateConsult={scrollToConsult}
      />

      <AdminAuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />

      {adminOpen && (
        <AdminDashboard
          onClose={() => setAdminOpen(false)}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <LawFirmApplication />
    </CmsProvider>
  );
}
