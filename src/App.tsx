import { MotionConfig } from 'framer-motion';
import { AboutBand } from './components/AboutBand';
import { ContactSection } from './components/ContactSection';
import { EducationStrengthsSection } from './components/EducationStrengthsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InternshipSection } from './components/InternshipSection';
import { Navbar } from './components/Navbar';
import { SkillsKnowledgeSection } from './components/SkillsKnowledgeSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  );
}

export default App;
