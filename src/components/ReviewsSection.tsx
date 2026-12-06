import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, Star, X } from 'lucide-react';
import { COPY, GuestReview, INITIAL_REVIEWS, Language } from '../data/restaurantData';
import { CoastalImage } from './CoastalImage';

interface ReviewsSectionProps {
  language: Language;
}

const STORAGE_KEY = 'southern_wave_custom_reviews_v1';
const MAX_REVIEW_PHOTOS = 5;

function compressImageToDataUrl(file: File, maxDimension = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function ReviewsSection({ language }: ReviewsSectionProps) {
  const [customReviews, setCustomReviews] = useState<GuestReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as GuestReview[]) : [];
    } catch {
      return [];
    }
  });
  const [showAll, setShowAll] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [author, setAuthor] = useState('');
  const [origin, setOrigin] = useState('');
  const [dishOrdered, setDishOrdered] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [photoNotice, setPhotoNotice] = useState('');
  const [isProcessingPhotos, setIsProcessingPhotos] = useState(false);
  const [formError, setFormError] = useState('');

  const [lightboxState, setLightboxState] = useState<{
    photos: string[];
    index: number;
    author: string;
  } | null>(null);

  const t = COPY[language].reviews;
  const allReviews = [...customReviews, ...INITIAL_REVIEWS];
  const visibleReviews = showAll ? allReviews : allReviews.slice(0, 3);
  const totalReviewCount = 203 + customReviews.length;

  useEffect(() => {
    if (!modalOpen && !lightboxState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxState) {
          setLightboxState(null);
        } else {
          setModalOpen(false);
        }
      }
      if (lightboxState) {
        if (e.key === 'ArrowLeft') {
          setLightboxState((prev) =>
            prev
              ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
              : null
          );
        }
        if (e.key === 'ArrowRight') {
          setLightboxState((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, lightboxState]);

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setPhotoNotice('');
    const remainingSlots = MAX_REVIEW_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setPhotoNotice(
        language === 'en'
          ? 'Maximum 5 photos allowed per review.'
          : 'එක් සමාලෝචනයක් සඳහා උපරිම ඡායාරූප 5ක් පමණි.'
      );
      e.target.value = '';
      return;
    }

    const imageFiles = Array.from(fileList).filter((file) => file.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setPhotoNotice(
        language === 'en'
          ? 'Please select valid image files (JPG, PNG, WEBP).'
          : 'කරුණාකර වලංගු ඡායාරූප ගොනු තෝරන්න.'
      );
      e.target.value = '';
      return;
    }

    const filesToAdd = imageFiles.slice(0, remainingSlots);
    if (imageFiles.length > remainingSlots) {
      setPhotoNotice(
        language === 'en'
          ? `Only ${MAX_REVIEW_PHOTOS} photos are allowed per review. Extra photos were skipped.`
          : `උපරිම ඡායාරූප ${MAX_REVIEW_PHOTOS}ක් පමණක් අවසර ඇත. අමතර ඡායාරූප මඟ හැරිනි.`
      );
    }

    setIsProcessingPhotos(true);
    try {
      const encoded = await Promise.all(filesToAdd.map((file) => compressImageToDataUrl(file)));
      setPhotos((prev) => [...prev, ...encoded].slice(0, MAX_REVIEW_PHOTOS));
    } catch {
      setPhotoNotice(
        language === 'en'
          ? 'One or more images could not be processed. Please try another photo.'
          : 'ඡායාරූප කිහිපයක් එක් කිරීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.'
      );
    } finally {
      setIsProcessingPhotos(false);
      e.target.value = '';
    }
  };

  const handleRemovePhoto = (indexToRemove: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    setPhotoNotice('');
  };

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || quote.trim().length < 12) {
      setFormError(
        language === 'en'
          ? 'Please enter your name and at least a short sentence about your visit.'
          : 'කරුණාකර ඔබේ නම සහ අදහස ඇතුළත් කරන්න.'
      );
      return;
    }

    const newReview: GuestReview = {
      id: `custom-${Date.now()}`,
      author: author.trim(),
      origin: {
        en: origin.trim() || 'Matara Guest',
        si: origin.trim() || 'මාතර අමුත්තා',
      },
      rating,
      date: 'December 2026',
      dishOrdered: {
        en: dishOrdered.trim() || 'Coastal Seafood Dining',
        si: dishOrdered.trim() || 'වෙරළබඩ මුහුදු ආහාර',
      },
      quote: {
        en: quote.trim(),
        si: quote.trim(),
      },
      photos: photos.slice(0, MAX_REVIEW_PHOTOS),
    };

    const updated = [newReview, ...customReviews];
    setCustomReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors if large images exceed quota
    }

    setAuthor('');
    setOrigin('');
    setDishOrdered('');
    setRating(5);
    setQuote('');
    setPhotos([]);
    setPhotoNotice('');
    setFormError('');
    setModalOpen(false);
  };

  return (
    <section id="reviews" className="py-20 md:py-28 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-14">
          <div>
            <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-3">
              {t.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight font-medium text-primary-container">
              {t.heading}
            </h2>
          </div>

          <div className="bg-surface-container-lowest px-8 py-5 rounded-xl ocean-shadow flex items-center gap-6 self-start md:self-auto">
            <div>
              <div className="font-display text-4xl sm:text-5xl font-semibold text-primary-container leading-none tabular-nums">
                4.8
                <span className="font-display text-xl text-on-surface-variant font-normal">/5</span>
              </div>
              <p className="text-xs font-medium text-on-surface-variant mt-1.5 tabular-nums">
                {language === 'en'
                  ? `${totalReviewCount} Google Reviews`
                  : `Google සමාලෝචන ${totalReviewCount}`}
              </p>
            </div>
            <div className="flex text-tertiary-fixed-dim gap-0.5" aria-label="4.8 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-tertiary-fixed-dim text-tertiary-fixed-dim"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {visibleReviews.map((review) => {
            const reviewPhotos = (review.photos || []).slice(0, MAX_REVIEW_PHOTOS);
            return (
              <article
                key={review.id}
                className="bg-surface-container-lowest p-8 rounded-xl ocean-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="flex gap-0.5 text-tertiary-fixed-dim"
                      aria-label={`${review.rating} stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'fill-tertiary-fixed-dim text-tertiary-fixed-dim'
                              : 'text-outline-variant'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-on-surface-variant">{review.date}</span>
                  </div>

                  <p className="text-base text-on-surface-variant italic leading-relaxed mb-5">
                    “{review.quote[language]}”
                  </p>

                  {reviewPhotos.length > 0 && (
                    <div className="mb-5">
                      <div className="grid grid-cols-5 gap-2">
                        {reviewPhotos.map((photoSrc, photoIdx) => (
                          <button
                            key={`${review.id}-photo-${photoIdx}`}
                            type="button"
                            onClick={() =>
                              setLightboxState({
                                photos: reviewPhotos,
                                index: photoIdx,
                                author: review.author,
                              })
                            }
                            aria-label={`View guest photo ${photoIdx + 1} by ${review.author}`}
                            className="aspect-square rounded-lg overflow-hidden bg-surface-container border border-outline-variant/40 hover:ring-2 hover:ring-secondary transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
                          >
                            <CoastalImage
                              src={photoSrc}
                              alt={`Guest dining photo ${photoIdx + 1} by ${review.author}`}
                              fallbackLabel="Guest Photo"
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-surface-container">
                  <div className="text-sm font-semibold text-primary-container">{review.author}</div>
                  <div className="text-xs text-on-surface-variant mt-0.5">
                    {review.origin[language]} · {review.dishOrdered[language]}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary-container text-primary-container text-sm font-semibold tracking-wide hover:bg-primary-container hover:text-on-primary transition-all duration-200 cursor-pointer"
          >
            {showAll ? t.showLess : t.readMore}
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-on-secondary text-sm font-semibold tracking-wide hover:bg-primary-container transition-all duration-200 cursor-pointer"
          >
            {t.writeReview}
          </button>
        </div>
      </div>

      {/* Write Review Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-review-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 md:p-8 ocean-shadow relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close review modal"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-2">
              {COPY[language].brand}
            </span>
            <h3
              id="write-review-title"
              className="font-display text-2xl font-semibold text-primary-container mb-6"
            >
              {language === 'en' ? 'Share Your Dining Experience' : 'ඔබේ අත්දැකීම බෙදාගන්න'}
            </h3>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <span className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                  {language === 'en' ? 'Your Rating' : 'ඔබේ ඇගයීම'}
                </span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-label={`Rate ${num} stars`}
                      className="p-1.5 rounded-lg hover:bg-surface-container transition-colors cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          num <= rating
                            ? 'fill-tertiary-fixed-dim text-tertiary-fixed-dim'
                            : 'text-outline-variant'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {language === 'en' ? 'Your Name' : 'ඔබේ නම'}
                  </label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={language === 'en' ? 'e.g. Amal Fernando' : 'උදා. අමල් ප්‍රනාන්දු'}
                    className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                    {language === 'en' ? 'City / Country' : 'නගරය / රට'}
                  </label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder={language === 'en' ? 'e.g. Matara, Sri Lanka' : 'මාතර, ශ්‍රී ලංකාව'}
                    className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  {language === 'en' ? 'Favourite Dish' : 'ප්‍රියතම ආහාරය'}
                </label>
                <input
                  type="text"
                  value={dishOrdered}
                  onChange={(e) => setDishOrdered(e.target.value)}
                  placeholder={
                    language === 'en' ? 'e.g. Matara Lagoon Crab Curry' : 'මාතර කලපු කකුළු ව්‍යංජනය'
                  }
                  className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  {language === 'en' ? 'Your Review' : 'ඔබේ සමාලෝචනය'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder={
                    language === 'en'
                      ? 'Tell future guests about the food, ambience, and hospitality...'
                      : 'ආහාර, පරිසරය සහ සේවාව ගැන ඔබේ අදහස් ලියන්න...'
                  }
                  className="w-full rounded-lg border border-outline-variant px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>

              {/* Photo Upload Section (Max 5) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                    {language === 'en' ? 'Add Photos (Max 5)' : 'ඡායාරූප එක් කරන්න (උපරිම 5)'}
                  </span>
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    {photos.length} / {MAX_REVIEW_PHOTOS}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2.5">
                  {photos.map((src, idx) => (
                    <div
                      key={`upload-preview-${idx}`}
                      className="relative aspect-square rounded-lg overflow-hidden border border-outline-variant/60 bg-surface-container"
                    >
                      <img
                        src={src}
                        alt={`Upload preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        aria-label={`Remove photo ${idx + 1}`}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-primary/85 text-on-primary flex items-center justify-center hover:bg-error transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}

                  {photos.length < MAX_REVIEW_PHOTOS && (
                    <label
                      className={`aspect-square rounded-lg border border-dashed border-outline-variant bg-surface-container-low hover:bg-surface-container hover:border-secondary flex flex-col items-center justify-center gap-1 text-on-surface-variant transition-colors cursor-pointer ${
                        isProcessingPhotos ? 'opacity-60 pointer-events-none' : ''
                      }`}
                    >
                      <ImagePlus className="w-5 h-5 text-secondary" aria-hidden="true" />
                      <span className="text-[11px] font-medium">
                        {isProcessingPhotos
                          ? '...'
                          : language === 'en'
                          ? 'Upload'
                          : 'එක් කරන්න'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        disabled={isProcessingPhotos || photos.length >= MAX_REVIEW_PHOTOS}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>

                {photoNotice && (
                  <p className="text-xs text-on-tertiary-container font-medium mt-2">
                    {photoNotice}
                  </p>
                )}
              </div>

              {formError && <p className="text-xs text-error font-medium">{formError}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-lg border border-outline-variant text-sm font-medium text-on-surface hover:bg-surface-container cursor-pointer"
                >
                  {language === 'en' ? 'Cancel' : 'අවලංගු කරන්න'}
                </button>
                <button
                  type="submit"
                  disabled={isProcessingPhotos}
                  className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary cursor-pointer disabled:opacity-60"
                >
                  {language === 'en' ? 'Publish Review' : 'පළ කරන්න'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Photo Lightbox */}
      {lightboxState && (
        <div
          className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Photos from ${lightboxState.author}'s review`}
          onClick={() => setLightboxState(null)}
        >
          <button
            type="button"
            aria-label="Close photo preview"
            onClick={() => setLightboxState(null)}
            className="absolute top-6 right-6 text-on-primary hover:text-tertiary-fixed-dim p-2 cursor-pointer transition-colors"
          >
            <X className="w-7 h-7" />
          </button>

          {lightboxState.photos.length > 1 && (
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxState((prev) =>
                  prev
                    ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
                    : null
                );
              }}
              className="absolute left-3 md:left-6 text-on-primary hover:text-tertiary-fixed-dim p-3 rounded-full bg-primary-container/70 hover:bg-primary-container cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxState.photos[lightboxState.index]}
              alt={`Guest photo ${lightboxState.index + 1} by ${lightboxState.author}`}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            />
            <p className="mt-4 text-sm text-on-primary/85">
              {lightboxState.author} ·{' '}
              <span className="tabular-nums">
                {lightboxState.index + 1} / {lightboxState.photos.length}
              </span>
            </p>
          </div>

          {lightboxState.photos.length > 1 && (
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxState((prev) =>
                  prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                );
              }}
              className="absolute right-3 md:right-6 text-on-primary hover:text-tertiary-fixed-dim p-3 rounded-full bg-primary-container/70 hover:bg-primary-container cursor-pointer transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
