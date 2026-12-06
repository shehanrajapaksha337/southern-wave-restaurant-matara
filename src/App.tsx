import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { Language } from './data/restaurantData';

const SECTION_IDS = ['home', 'about', 'menu', 'gallery', 'reviews', 'contact'];

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefilledDishRequest, setPrefilledDishRequest] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleSelectDishForReservation = (dishName: string) => {
    setPrefilledDishRequest(dishName);
    const reserveEl = document.getElementById('reserve');
    reserveEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        activeSection={activeSection}
      />
      <main>
        <HeroSection language={language} />
        <AboutSection language={language} />
        <MenuSection
          language={language}
          onSelectDishForReservation={handleSelectDishForReservation}
        />
        <WhyChooseUsSection language={language} />
        <GallerySection language={language} />
        <ReviewsSection language={language} />
        <ReservationSection
          language={language}
          prefilledRequest={prefilledDishRequest}
        />
      </main>
      <ContactFooter language={language} activeSection={activeSection} />
    </div>
  );
}
