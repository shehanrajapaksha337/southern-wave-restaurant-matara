import { useEffect, useMemo, useState } from 'react';
import { Flame, MapPin, Search, UtensilsCrossed, Wine, X } from 'lucide-react';
import {
  COPY,
  DishItem,
  formatLkr,
  Language,
  MENU_ITEMS,
  MENU_SECTIONS,
  MenuCategory,
  MenuSectionId,
} from '../data/restaurantData';
import { CoastalImage } from './CoastalImage';

interface MenuSectionProps {
  language: Language;
  onSelectDishForReservation: (dishName: string) => void;
}

export function MenuSection({ language, onSelectDishForReservation }: MenuSectionProps) {
  const [activeFilter, setActiveFilter] = useState<MenuCategory>('all');
  const [activeCourse, setActiveCourse] = useState<MenuSectionId | 'all'>('all');
  const [boardSearch, setBoardSearch] = useState('');
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [fullMenuSection, setFullMenuSection] = useState<MenuSectionId | 'all'>('all');
  const [modalSearch, setModalSearch] = useState('');

  const t = COPY[language].menu;

  const filterTabs: { id: MenuCategory; label: string }[] = [
    { id: 'all', label: t.tabs.all },
    { id: 'seafood', label: t.tabs.seafood },
    { id: 'srilankan', label: t.tabs.srilankan },
    { id: 'vegetarian', label: t.tabs.vegetarian },
    { id: 'beverages', label: t.tabs.beverages },
  ];

  const featuredDishes = useMemo(() => {
    const featured = MENU_ITEMS.filter((d) => d.featured);
    if (activeFilter === 'all') return featured;
    return featured.filter((d) => d.categories.includes(activeFilter));
  }, [activeFilter]);

  const groupedBoardSections = useMemo(() => {
    const q = boardSearch.trim().toLowerCase();
    return MENU_SECTIONS.filter((sec) => activeCourse === 'all' || sec.id === activeCourse)
      .map((sec) => {
        const items = MENU_ITEMS.filter((dish) => {
          if (dish.section !== sec.id) return false;
          const matchesCat =
            activeFilter === 'all' || dish.categories.includes(activeFilter);
          if (!matchesCat) return false;
          if (!q) return true;
          return (
            dish.name[language].toLowerCase().includes(q) ||
            dish.description[language].toLowerCase().includes(q) ||
            sec.title[language].toLowerCase().includes(q)
          );
        });
        return { section: sec, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeFilter, activeCourse, boardSearch, language]);

  const groupedModalSections = useMemo(() => {
    const q = modalSearch.trim().toLowerCase();
    return MENU_SECTIONS.filter((sec) => fullMenuSection === 'all' || sec.id === fullMenuSection)
      .map((sec) => {
        const items = MENU_ITEMS.filter((dish) => {
          if (dish.section !== sec.id) return false;
          if (!q) return true;
          return (
            dish.name[language].toLowerCase().includes(q) ||
            dish.description[language].toLowerCase().includes(q) ||
            sec.title[language].toLowerCase().includes(q)
          );
        });
        return { section: sec, items };
      })
      .filter((group) => group.items.length > 0);
  }, [fullMenuSection, modalSearch, language]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDish(null);
        setFullMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleBookDish = (dish: DishItem) => {
    setSelectedDish(null);
    setFullMenuOpen(false);
    onSelectDishForReservation(dish.name[language]);
  };

  return (
    <section id="menu" className="py-20 md:py-28 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-3">
            {t.kicker}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight font-medium text-primary-container mb-4 [text-wrap:balance]">
            {t.heading}
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">{t.subcopy}</p>
        </div>

        <div
          aria-label="Menu Categories"
          className="flex flex-wrap justify-center gap-3 mb-12"
          role="tablist"
        >
          {filterTabs.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(tab.id);
                  setActiveCourse('all');
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Featured Signature Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="menu-grid">
          {featuredDishes.map((dish) => (
            <article
              key={dish.id}
              onClick={() => setSelectedDish(dish)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDish(dish);
                }
              }}
              tabIndex={0}
              role="button"
              className="bg-surface-container-lowest rounded-xl overflow-hidden ocean-shadow flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-secondary"
            >
              <div>
                <div className="h-56 overflow-hidden">
                  {dish.image && (
                    <CoastalImage
                      src={dish.image}
                      alt={dish.name[language]}
                      fallbackLabel={dish.name[language]}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                      {dish.categoryLabel[language]}
                    </span>
                    <span className="text-sm font-semibold text-on-tertiary-container tabular-nums whitespace-nowrap">
                      {formatLkr(dish.priceLkr)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-primary-container mb-2">
                    {dish.name[language]}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {dish.description[language]}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-4 pt-1 flex items-center justify-between text-xs text-on-surface-variant/75 border-t border-surface-container/60">
                <span>{dish.spiceLevel?.[language]}</span>
                <span className="text-secondary font-medium">{t.tapHint}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Complete À La Carte Menu Board */}
        <div className="mt-16 bg-surface-container-lowest rounded-2xl ocean-shadow p-6 md:p-10 border border-outline-variant/30">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant/40">
            <div>
              <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-2">
                {language === 'en' ? 'Kitchen & Fresh Beverages' : 'සම්පූර්ණ ආහාර හා පාන මෙනුව'}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-primary-container">
                {language === 'en' ? 'Full House Menu' : 'අපගේ සම්පූර්ණ මෙනුව'}
              </h3>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={boardSearch}
                onChange={(e) => setBoardSearch(e.target.value)}
                placeholder={
                  language === 'en' ? 'Search Kottu, Chopsy, Lassi...' : 'කොත්තු, රයිස්, ලස්සි සොයන්න...'
                }
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-outline-variant bg-surface-container-low/50 focus:bg-surface-container-lowest focus:border-secondary focus:outline-none"
              />
            </div>
          </div>

          {/* Course Filter Chips */}
          <div className="flex flex-wrap gap-2 py-6 border-b border-outline-variant/30">
            <button
              type="button"
              onClick={() => setActiveCourse('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeCourse === 'all'
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {language === 'en' ? 'All Courses' : 'සියලුම වර්ග'}
            </button>
            {MENU_SECTIONS.map((sec) => {
              const isSelected = activeCourse === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveCourse(sec.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {sec.title[language]}
                </button>
              );
            })}
          </div>

          {/* Grouped Course Grid */}
          {groupedBoardSections.length === 0 ? (
            <div className="py-12 text-center text-on-surface-variant">
              {language === 'en'
                ? 'No menu items match your current filter. Try selecting "All" or clearing the search.'
                : 'ඔබ තෝරාගත් පෙරහනට ගැලපෙන ආහාර නොමැත.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-8">
              {groupedBoardSections.map(({ section, items }) => (
                <div key={section.id} className="flex flex-col">
                  <div className="pb-3 mb-4 border-b-2 border-primary-container/15 flex items-baseline justify-between gap-4">
                    <div>
                      <h4 className="font-display text-2xl font-semibold text-primary-container">
                        {section.title[language]}
                      </h4>
                      {section.subtitle && (
                        <p className="text-xs font-medium text-secondary mt-0.5">
                          {section.subtitle[language]}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-on-surface-variant tabular-nums">
                      {items.length} {language === 'en' ? 'items' : 'වර්ග'}
                    </span>
                  </div>

                  <ul className="divide-y divide-outline-variant/25">
                    {items.map((dish) => (
                      <li key={dish.id} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => setSelectedDish(dish)}
                              className="text-left font-medium text-base text-primary-container hover:text-secondary transition-colors cursor-pointer"
                            >
                              {dish.name[language]}
                            </button>
                            <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                              {dish.description[language]}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-on-tertiary-container tabular-nums whitespace-nowrap shrink-0 pt-0.5">
                            {formatLkr(dish.priceLkr)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="text-center mt-12">
          <button
            type="button"
            onClick={() => {
              setFullMenuSection(activeCourse);
              setFullMenuOpen(true);
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold tracking-wide hover:bg-secondary hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            {t.viewFull}
            <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-lg w-full overflow-hidden ocean-shadow relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close dish details"
              onClick={() => setSelectedDish(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-primary-container/85 text-on-primary flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedDish.image && (
              <div className="h-60 overflow-hidden">
                <CoastalImage
                  src={selectedDish.image}
                  alt={selectedDish.name[language]}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between gap-2 mb-2 pr-10">
                <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                  {selectedDish.categoryLabel[language]}
                </span>
                <span className="text-base font-bold text-on-tertiary-container tabular-nums">
                  {formatLkr(selectedDish.priceLkr)}
                </span>
              </div>
              <h3
                id="dish-modal-title"
                className="font-display text-2xl font-semibold text-primary-container mb-3"
              >
                {selectedDish.name[language]}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                {selectedDish.description[language]}
              </p>

              {(selectedDish.spiceLevel || selectedDish.originNote || selectedDish.pairing) && (
                <div className="space-y-3 mb-7 text-sm">
                  {selectedDish.spiceLevel && (
                    <div className="flex items-start gap-3">
                      <Flame className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      <span className="text-on-surface-variant">
                        {selectedDish.spiceLevel[language]}
                      </span>
                    </div>
                  )}
                  {selectedDish.originNote && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      <span className="text-on-surface-variant">
                        {selectedDish.originNote[language]}
                      </span>
                    </div>
                  )}
                  {selectedDish.pairing && (
                    <div className="flex items-start gap-3">
                      <Wine className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      <span className="text-on-surface-variant">
                        {language === 'en' ? 'Suggested pairing: ' : 'සුදුසු පානය: '}
                        <strong className="text-primary-container font-medium">
                          {selectedDish.pairing[language]}
                        </strong>
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="px-4 py-2.5 rounded-lg border border-outline-variant text-sm font-medium text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Close' : 'වසන්න'}
                </button>
                <button
                  type="button"
                  onClick={() => handleBookDish(selectedDish)}
                  className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Reserve Table for This Dish' : 'මෙම ආහාරය සඳහා වෙන්කරන්න'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Menu Modal */}
      {fullMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-menu-title"
          onClick={() => setFullMenuOpen(false)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col ocean-shadow overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 md:px-8 py-5 bg-primary-container text-on-primary flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-tertiary-fixed-dim uppercase tracking-widest block">
                  {COPY[language].brand}
                </span>
                <h3 id="full-menu-title" className="font-display text-2xl font-semibold">
                  {language === 'en' ? 'Complete Coastal Menu' : 'සම්පූර්ණ වෙරළබඩ මෙනුව'}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close full menu"
                onClick={() => setFullMenuOpen(false)}
                className="p-2 rounded-lg text-on-primary/80 hover:text-on-primary hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 md:px-8 py-4 bg-surface-container-low border-b border-outline-variant/40 flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                  {language === 'en' ? 'Browse by Course' : 'වර්ගය අනුව තෝරන්න'}
                </span>
                <div className="relative sm:w-64">
                  <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={modalSearch}
                    onChange={(e) => setModalSearch(e.target.value)}
                    placeholder={language === 'en' ? 'Search dishes...' : 'ආහාර සොයන්න...'}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-outline-variant bg-surface-container-lowest focus:border-secondary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setFullMenuSection('all')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    fullMenuSection === 'all'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {language === 'en' ? 'All' : 'සියල්ල'}
                </button>
                {MENU_SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setFullMenuSection(sec.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      fullMenuSection === sec.id
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {sec.title[language]}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-8">
              {groupedModalSections.length === 0 ? (
                <p className="text-center text-on-surface-variant py-10">
                  {language === 'en'
                    ? 'No dishes match your filter. Try clearing the search.'
                    : 'ඔබ සෙවූ ආහාර හමු නොවීය.'}
                </p>
              ) : (
                groupedModalSections.map(({ section, items }) => (
                  <div key={section.id}>
                    <div className="pb-2 mb-3 border-b border-outline-variant/50">
                      <h4 className="font-display text-xl font-semibold text-primary-container">
                        {section.title[language]}
                      </h4>
                      {section.subtitle && (
                        <p className="text-xs font-medium text-secondary mt-0.5">
                          {section.subtitle[language]}
                        </p>
                      )}
                    </div>

                    <div className="divide-y divide-outline-variant/30">
                      {items.map((dish) => (
                        <div
                          key={dish.id}
                          className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
                        >
                          <div className="max-w-xl">
                            <h5 className="font-medium text-base text-primary-container">
                              {dish.name[language]}
                            </h5>
                            <p className="text-xs text-on-surface-variant mt-0.5">
                              {dish.description[language]}
                            </p>
                          </div>
                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                            <span className="text-sm font-bold text-on-tertiary-container tabular-nums whitespace-nowrap">
                              {formatLkr(dish.priceLkr)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleBookDish(dish)}
                              className="text-xs font-semibold text-secondary hover:text-primary-container underline underline-offset-4 cursor-pointer whitespace-nowrap"
                            >
                              {language === 'en' ? 'Request with Booking' : 'වෙන්කිරීමට එක් කරන්න'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
