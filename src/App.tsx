import { useState, useEffect } from 'react';
import { Navbar, NavItem } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { UsageScenesSection } from './components/UsageScenesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { PurchaseInquirySection } from './components/PurchaseInquirySection';
import { CreditsSection } from './components/CreditsSection';
import { Footer } from './components/Footer';

const NAV_ITEMS: NavItem[] = [
  { id: 'features', label: '특징' },
  { id: 'scenes', label: '사용 장면' },
  { id: 'reviews', label: '후기' },
  { id: 'credits', label: '정보·Credits' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('features');

  useEffect(() => {
    const sectionIds = ['overview', 'problem', 'features', 'scenes', 'reviews', 'inquiry', 'credits'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          const current = sectionIds[i];
          if (current === 'overview' || current === 'problem') {
            setActiveSection('features');
          } else if (current === 'inquiry') {
            setActiveSection('reviews');
          } else {
            setActiveSection(current);
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#111827]">
      <Navbar
        items={NAV_ITEMS}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className="flex-1">
        <HeroSection onNavigate={setActiveSection} />
        <ProblemSection />
        <FeaturesSection />
        <UsageScenesSection />
        <ReviewsSection />
        <PurchaseInquirySection />
        <CreditsSection />
      </main>

      <Footer items={NAV_ITEMS} onSelectSection={setActiveSection} />
    </div>
  );
}
