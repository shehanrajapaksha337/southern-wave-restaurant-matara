import { useEffect, useState } from 'react';
import { ArrowUp, Clock, Instagram, MapPin, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import { COPY, IMAGES, Language } from '../data/restaurantData';
import { CoastalImage } from './CoastalImage';

interface ContactFooterProps {
  language: Language;
  activeSection: string;
}

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Southern+Wave+Restaurant/@5.9387695,80.5090802,17.55z/data=!4m15!1m8!3m7!1s0x3ae13ee4ba8c0cf5:0x30af37d62e08c7bc!2sPubudu+Mawatha,+Matara!3b1!8m2!3d5.9376351!4d80.511306!16s%2Fg%2F11h6r9sy_9!3m5!1s0x3ae13f0033abe6d5:0x316a0d9fb6597993!8m2!3d5.9394114!4d80.5108497!16s%2Fg%2F11ms3l6055?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';

export function ContactFooter({ language, activeSection }: ContactFooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const c = COPY[language].contact;
  const f = COPY[language].footer;
  const nav = COPY[language].nav;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section id="contact" className="py-20 md:py-28 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Southern Wave Restaurant location in Google Maps"
              className="lg:col-span-7 rounded-xl overflow-hidden ocean-shadow h-[420px] relative block group focus-visible:outline-2 focus-visible:outline-secondary"
            >
              <CoastalImage
                src={IMAGES.map}
                alt="Map of Southern Wave Restaurant along Pubudu Mawatha in Matara, Sri Lanka"
                fallbackLabel="Pubudu Mawatha, Matara (WGQ6+Q8)"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-surface-container-lowest/95 backdrop-blur-md px-5 py-3 rounded-lg ocean-shadow">
                <p className="text-sm font-semibold text-primary-container">{c.mapTitle}</p>
                <p className="text-xs text-on-surface-variant">{c.mapPlus}</p>
              </div>
            </a>

            <div className="lg:col-span-5">
              <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-3">
                {c.kicker}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight font-medium text-primary-container mb-6 [text-wrap:balance]">
                {c.heading}
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-secondary mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-medium text-primary-container">
                      {c.hoursLabel}
                    </h3>
                    <p className="text-base text-on-surface-variant">{c.hoursValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-secondary mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-medium text-primary-container">
                      {c.addressLabel}
                    </h3>
                    <p className="text-base text-on-surface-variant">{c.addressValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-secondary mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-medium text-primary-container">
                      {c.phoneLabel}
                    </h3>
                    <p className="text-base text-on-surface-variant tabular-nums">{c.phoneValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Instagram className="w-5 h-5 text-secondary mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-medium text-primary-container">
                      Instagram
                    </h3>
                    <a
                      href="https://www.instagram.com/southernwave_restaurant/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-secondary hover:underline"
                    >
                      @southernwave_restaurant
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary transition-all duration-200 whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  {c.directions}
                </a>
                <a
                  href="tel:+94715145500"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-primary-container text-primary-container text-sm font-semibold hover:bg-primary-container hover:text-on-primary transition-all duration-200 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {c.callNow}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-primary-container text-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-on-primary/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-12 h-12 rounded-full overflow-hidden border border-tertiary-fixed-dim/40 bg-black shrink-0">
                <img
                  src="/assets/aistudio/Screenshot_2026-12-07_014837_6a78db90.png"
                  alt="Southern Wave Restaurant Logo"
                  className="w-full h-full object-cover object-[74%_50%] scale-[1.22] translate-y-[3.5%]"
                />
              </span>
              <div className="font-display text-2xl font-medium text-on-primary">
                {COPY[language].brand}
              </div>
            </div>
            <p className="text-sm text-on-primary/75 max-w-sm leading-relaxed mb-6">{f.desc}</p>
            <div className="flex items-center gap-4 text-xs font-medium tracking-wide">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tertiary-fixed-dim hover:text-tertiary-fixed transition-colors"
              >
                Facebook
              </a>
              <span className="text-on-primary/30" aria-hidden="true">
                •
              </span>
              <a
                href="https://www.instagram.com/southernwave_restaurant/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tertiary-fixed-dim hover:text-tertiary-fixed transition-colors"
              >
                Instagram
              </a>
              <span className="text-on-primary/30" aria-hidden="true">
                •
              </span>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-tertiary-fixed-dim hover:text-tertiary-fixed transition-colors cursor-pointer"
              >
                {f.privacy}
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold tracking-wider text-tertiary-fixed-dim mb-4">
              {f.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: nav.home },
                { id: 'about', label: nav.about },
                { id: 'menu', label: nav.menu },
                { id: 'gallery', label: nav.gallery },
                { id: 'reviews', label: nav.reviews },
                { id: 'contact', label: nav.contact },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`transition-colors ${
                      activeSection === link.id
                        ? 'text-tertiary-fixed-dim font-semibold'
                        : 'text-on-primary-container hover:text-tertiary-fixed-dim'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold tracking-wider text-tertiary-fixed-dim mb-4">
              {f.hoursContact}
            </h4>
            <p className="text-sm text-on-primary/80 mb-2">{c.hoursValue}</p>
            <p className="text-sm text-on-primary/80 mb-2">{c.addressValue}</p>
            <a
              href="tel:+94715145500"
              className="text-sm text-tertiary-fixed-dim hover:underline tabular-nums"
            >
              {c.phoneValue}
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-on-primary/70">{f.copyright}</p>
          <p className="text-xs font-medium text-tertiary-fixed-dim tracking-wide">{f.location}</p>
        </div>
      </footer>

      {/* Floating Call, WhatsApp & Back-to-Top Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a
          aria-label="Call Southern Wave Restaurant"
          href="tel:+94715145500"
          className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-lg hover:bg-secondary transition-all duration-200 hover:scale-105"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
        </a>
        <a
          aria-label="WhatsApp Southern Wave Restaurant"
          href="https://wa.me/94715145500"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-lg hover:bg-primary-container transition-all duration-200 hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </a>
        {showBackToTop && (
          <button
            type="button"
            aria-label="Back to Top"
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-tertiary-fixed-dim text-primary flex items-center justify-center shadow-lg hover:bg-tertiary-fixed transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="bg-surface-container-lowest text-on-surface rounded-2xl max-w-lg w-full p-6 md:p-8 ocean-shadow relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close privacy policy"
              onClick={() => setPrivacyOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 id="privacy-title" className="font-display text-2xl font-semibold text-primary-container mb-3">
              {f.privacy}
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              {language === 'en'
                ? 'Southern Wave Restaurant collects reservation contact details (name, phone number, email, and dining preferences) solely to coordinate and confirm your table booking in Matara. We never sell or share guest contact information with third parties.'
                : 'මාතර සදර්න් වේව් අවන්හල ඔබේ නම, දුරකථන අංකය සහ විද්‍යුත් තැපැල් ලිපිනය ලබා ගන්නේ ඔබේ මේස වෙන්කිරීම් තහවුරු කිරීම සඳහා පමණි. කිසිදු තෙවන පාර්ශ්වයක් සමඟ ඔබේ තොරතුරු බෙදා නොගනී.'}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary cursor-pointer"
              >
                {language === 'en' ? 'Close' : 'වසන්න'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
