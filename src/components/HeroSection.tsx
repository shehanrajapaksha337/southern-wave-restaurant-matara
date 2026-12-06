import { ArrowRight, Star } from 'lucide-react';
import { COPY, IMAGES, Language } from '../data/restaurantData';
import { CoastalImage } from './CoastalImage';

interface HeroSectionProps {
  language: Language;
}

export function HeroSection({ language }: HeroSectionProps) {
  const t = COPY[language].hero;

  return (
    <section
      id="home"
      className="relative min-h-[760px] lg:min-h-[860px] flex items-center overflow-hidden bg-primary-container"
    >
      <CoastalImage
        src={IMAGES.hero}
        alt="Southern Wave Restaurant coastal seafood dining overlooking the Indian Ocean in Matara"
        fallbackLabel="Southern Wave Coastal Dining"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-container/95 via-primary-container/75 to-primary-container/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 pb-32 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-container-lowest/15 backdrop-blur-md text-on-primary mb-8 border border-tertiary-fixed-dim/30">
            <Star className="w-4 h-4 text-tertiary-fixed-dim fill-tertiary-fixed-dim shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wide whitespace-nowrap">{t.rating}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-semibold tracking-tight text-on-primary mb-6 [text-wrap:balance]">
            {t.headline}
          </h1>

          <p className="text-lg leading-relaxed text-on-primary/85 mb-10 max-w-xl">
            {t.subcopy}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg bg-tertiary-fixed-dim text-primary text-sm font-semibold tracking-wide hover:bg-tertiary-fixed hover:-translate-y-0.5 transition-all duration-200 active:scale-95 whitespace-nowrap"
            >
              {t.ctaPrimary}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-on-primary/50 text-on-primary text-sm font-semibold tracking-wide hover:bg-on-primary/10 transition-all duration-200 whitespace-nowrap"
            >
              {t.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg
          className="w-[108%] h-16 md:h-24 text-surface animate-wave"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0,64 C240,120 480,10 720,64 C960,118 1200,20 1440,64 L1440,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
