import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COPY, GALLERY_ITEMS, Language } from '../data/restaurantData';
import { CoastalImage } from './CoastalImage';

interface GallerySectionProps {
  language: Language;
}

export function GallerySection({ language }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const t = COPY[language].gallery;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-3">
              {t.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight font-medium text-primary-container">
              {t.heading}
            </h2>
          </div>
          <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">{t.subcopy}</p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="break-inside-avoid rounded-xl overflow-hidden ocean-shadow cursor-pointer group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-secondary"
              aria-label={`View ${item.title[language]} in full screen`}
            >
              <CoastalImage
                src={item.image}
                alt={item.title[language]}
                fallbackLabel={item.title[language]}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-container/85 via-primary-container/35 to-transparent p-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                <p className="font-display text-base font-medium text-on-primary">
                  {item.title[language]}
                </p>
                <p className="text-xs text-on-primary/80 mt-0.5">{item.caption[language]}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[language]}
          className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            type="button"
            aria-label="Close Gallery"
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-on-primary hover:text-tertiary-fixed-dim p-2 cursor-pointer transition-colors"
          >
            <X className="w-7 h-7" />
          </button>

          <button
            type="button"
            aria-label="Previous photograph"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 md:left-6 text-on-primary hover:text-tertiary-fixed-dim p-3 rounded-full bg-primary-container/70 hover:bg-primary-container cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <CoastalImage
              src={activeItem.image}
              alt={activeItem.title[language]}
              className="max-h-[78vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center text-on-primary">
              <p className="font-display text-lg font-medium text-tertiary-fixed-dim">
                {activeItem.title[language]}
              </p>
              <p className="text-sm text-on-primary/80 mt-1">
                {activeItem.caption[language]} ·{' '}
                <span className="tabular-nums">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next photograph"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 md:right-6 text-on-primary hover:text-tertiary-fixed-dim p-3 rounded-full bg-primary-container/70 hover:bg-primary-container cursor-pointer transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
