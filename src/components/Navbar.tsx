import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COPY, Language } from '../data/restaurantData';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeSection: string;
}

export function Navbar({ language, onLanguageChange, activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = COPY[language];

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'menu', label: t.nav.menu },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="top-nav"
      className="sticky top-0 w-full z-50 bg-surface-container-lowest/92 backdrop-blur-md shadow-md transition-all duration-300"
    >
      <div className="flex justify-between items-center gap-6 max-w-7xl mx-auto px-4 md:px-8 py-4">
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <span className="w-11 h-11 rounded-full overflow-hidden border border-primary-container/20 shadow-sm bg-black flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0">
            <img
              src="/assets/aistudio/Screenshot_2026-12-07_014837_6a78db90.png"
              alt="Southern Wave Restaurant Logo"
              className="w-full h-full object-cover object-[74%_50%] scale-[1.22] translate-y-[3.5%]"
            />
          </span>
          <span className="font-display text-xl md:text-2xl text-primary-container tracking-tight font-bold whitespace-nowrap">
            {t.brand}
          </span>
        </a>

        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-secondary font-semibold border-b-2 border-secondary pb-1'
                    : 'text-on-surface-variant font-medium hover:text-secondary pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className="hidden sm:flex items-center bg-surface-container-low rounded-full px-3 py-1.5 gap-2 border border-outline-variant/40"
            role="group"
            aria-label="Language Selector"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`text-xs tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                language === 'en'
                  ? 'text-primary-container font-bold'
                  : 'text-on-surface-variant hover:text-secondary font-medium'
              }`}
            >
              EN
            </button>
            <span className="text-outline-variant" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange('si')}
              className={`text-xs tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                language === 'si'
                  ? 'text-primary-container font-bold'
                  : 'text-on-surface-variant hover:text-secondary font-medium'
              }`}
            >
              සිංහල
            </button>
          </div>

          <a
            href="#reserve"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold tracking-wide hover:bg-secondary hover:-translate-y-0.5 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0"
          >
            {t.nav.reserve}
          </a>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-primary-container hover:bg-surface-container transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest px-6 pb-6 pt-3 shadow-lg border-t border-outline-variant/30">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`text-sm py-1.5 transition-colors ${
                    isActive ? 'text-secondary font-semibold' : 'text-on-surface-variant font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30">
              <div className="flex items-center bg-surface-container-low rounded-full px-3 py-1.5 gap-2">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`text-xs ${language === 'en' ? 'text-primary-container font-bold' : 'text-on-surface-variant'}`}
                >
                  EN
                </button>
                <span className="text-outline-variant">|</span>
                <button
                  type="button"
                  onClick={() => onLanguageChange('si')}
                  className={`text-xs ${language === 'si' ? 'text-primary-container font-bold' : 'text-on-surface-variant'}`}
                >
                  සිංහල
                </button>
              </div>
              <a
                href="#reserve"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold"
              >
                {t.nav.reserve}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
