import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingBanner } from './components/BookingBanner';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PriceListSection } from './components/PriceListSection';
import { ServicesSection } from './components/ServicesSection';
import { SpecialtiesBand } from './components/SpecialtiesBand';
import { NAV_ITEMS } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#050403] text-[#f6f1e7]">
      <Header activeSection={activeSection} onSelectSection={setActiveSection} />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <GallerySection />
        <SpecialtiesBand />
        <PriceListSection />
        <BookingBanner />
      </main>
      <Footer />
    </div>
  );
}
