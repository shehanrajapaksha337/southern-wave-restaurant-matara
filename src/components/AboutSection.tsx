import { useEffect, useState } from 'react';
import { Anchor, ArrowRight, Flame, Leaf, X } from 'lucide-react';
import { COPY, IMAGES, Language } from '../data/restaurantData';
import { CoastalImage } from './CoastalImage';

interface AboutSectionProps {
  language: Language;
}

export function AboutSection({ language }: AboutSectionProps) {
  const [storyOpen, setStoryOpen] = useState(false);
  const t = COPY[language].about;

  useEffect(() => {
    if (!storyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStoryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [storyOpen]);

  return (
    <section id="about" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-xl overflow-hidden ocean-shadow">
              <CoastalImage
                src={IMAGES.aboutInterior}
                alt="Sun-drenched coastal dining interior at Southern Wave Restaurant in Matara"
                fallbackLabel="Coastal Dining Interior"
                className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-primary-container text-on-primary p-6 rounded-xl ocean-shadow max-w-[240px]">
              <p className="font-display text-xl font-medium text-tertiary-fixed-dim mb-1">
                {t.badgeTitle}
              </p>
              <p className="text-sm leading-relaxed text-on-primary/80">{t.badgeBody}</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-3">
              {t.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight font-medium text-primary-container mb-6 [text-wrap:balance]">
              {t.heading}
            </h2>
            <p className="text-lg leading-relaxed text-on-surface-variant mb-6">{t.p1}</p>
            <p className="text-base leading-relaxed text-on-surface-variant mb-8">{t.p2}</p>
            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-primary-container text-primary-container text-sm font-semibold tracking-wide hover:bg-primary-container hover:text-on-primary transition-all duration-200 cursor-pointer"
            >
              {t.cta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {storyOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          onClick={() => setStoryOpen(false)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-6 md:p-10 ocean-shadow relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close story dialog"
              onClick={() => setStoryOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-2">
              {language === 'en' ? 'Matara Culinary Heritage' : 'මාතර ආහාර උරුමය'}
            </span>
            <h3 id="story-modal-title" className="font-display text-2xl sm:text-3xl font-semibold text-primary-container mb-4">
              {language === 'en'
                ? 'From Dawn Fishery Boats to Your Evening Table'
                : 'උදෑසන ධීවර බෝට්ටු වල සිට ඔබේ රාත්‍රී මේසය දක්වා'}
            </h3>
            <p className="text-base text-on-surface-variant leading-relaxed mb-6">
              {language === 'en'
                ? 'Every morning at 6:00 AM, our kitchen team visits the landing sites around Matara and Mirissa to hand-select line-caught red snapper, lagoon crabs, and Indian Ocean tiger prawns. Back on Pubudu Mawatha, we slow-roast whole Ceylon spices in clay pots and press fresh coconut milk daily—never relying on shortcuts or pre-ground pastes.'
                : 'සෑම උදෑසනකම පෙ.ව. 6:00 ට අපගේ සූපවේදී කණ්ඩායම මාතර සහ මිරිස්ස ධීවර වරායන් වෙත ගොස් නැවුම් මාළු, කලපු කකුළුවන් සහ ටයිගර් ඉස්සන් තෝරා ගනී. පුබුදු මාවතේ අපගේ මුළුතැන්ගෙයිදී දේශීය කුළුබඩු මැටි හට්ටිවල බැද නැවුම් පොල් කිරි සමඟ පිළියෙළ කරනු ලැබේ.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-surface-container-low">
                <Anchor className="w-5 h-5 text-secondary mb-2" />
                <p className="font-display font-semibold text-primary-container text-base mb-1">
                  {language === 'en' ? '6 AM Harbour Run' : 'උදෑසන 6 ධීවර අස්වැන්න'}
                </p>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {language === 'en'
                    ? 'Direct partnerships with day-boat fishers across southern Sri Lanka.'
                    : 'දකුණු පළාතේ දේශීය ධීවරයින් සමඟ සෘජු සබඳතා.'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low">
                <Flame className="w-5 h-5 text-secondary mb-2" />
                <p className="font-display font-semibold text-primary-container text-base mb-1">
                  {language === 'en' ? 'Clay-Pot Roasting' : 'මැටි හට්ටි සැකසුම'}
                </p>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {language === 'en'
                    ? 'Whole cinnamon, black pepper, and goraka roasted to order.'
                    : 'කුරුඳු, ගම්මිරිස් සහ ගොරකා නැවුම්ව බැද පිසීම.'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low">
                <Leaf className="w-5 h-5 text-secondary mb-2" />
                <p className="font-display font-semibold text-primary-container text-base mb-1">
                  {language === 'en' ? 'Garden Herbs' : 'ගෙවතු ඖෂධ පැළෑටි'}
                </p>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {language === 'en'
                    ? 'Curry leaves, pandan, and king coconut harvested steps from the kitchen.'
                    : 'කරපිංචා, රම්පෙ සහ තැඹිලි අවට ගෙවතු වලින්.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setStoryOpen(false)}
                className="px-5 py-2.5 rounded-lg border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Close' : 'වසන්න'}
              </button>
              <a
                href="#reserve"
                onClick={() => setStoryOpen(false)}
                className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary transition-colors"
              >
                {language === 'en' ? 'Reserve Your Table' : 'මේසයක් වෙන්කරන්න'}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
