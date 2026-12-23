import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AboutBand } from './components/AboutBand';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ContactSection } from './components/ContactSection';
import { EducationStrengthsSection } from './components/EducationStrengthsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InternshipSection } from './components/InternshipSection';
import { Navbar } from './components/Navbar';
import { SkillsKnowledgeSection } from './components/SkillsKnowledgeSection';
import { PortfolioProvider } from './context/PortfolioContext';

function PortfolioContent() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname.replace(/\/+$/, '') === '/admin'
  );

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(window.location.pathname.replace(/\/+$/, '') === '/admin');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return <AdminDashboard onBackToPortfolio={navigateHome} />;
  }

  return (
    <div className="min-h-screen bg-[#2B000D] text-[#FFF0F4] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutBand />
        <InternshipSection />
        <SkillsKnowledgeSection />
        <EducationStrengthsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <PortfolioContent />
      </PortfolioProvider>
    </MotionConfig>
  );
}

export default App;
