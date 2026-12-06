import { FormEvent, useEffect, useState } from 'react';
import { CalendarCheck2, MessageCircle, Phone } from 'lucide-react';
import { COPY, Language } from '../data/restaurantData';

interface ReservationSectionProps {
  language: Language;
  prefilledRequest?: string;
}

interface ReservationReceipt {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

const RESERVATION_STORAGE_KEY = 'southern_wave_last_reservation_v1';

export function ReservationSection({ language, prefilledRequest }: ReservationSectionProps) {
  const t = COPY[language].reserve;

  const todayIso = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [requests, setRequests] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(() => {
    try {
      const saved = localStorage.getItem(RESERVATION_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as ReservationReceipt) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (prefilledRequest) {
      setRequests((prev) =>
        prev.includes(prefilledRequest)
          ? prev
          : prev
          ? `${prev}, ${prefilledRequest}`
          : `Would like to order: ${prefilledRequest}`
      );
      setReceipt(null);
    }
  }, [prefilledRequest]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = phone.replace(/[\s()-]/g, '');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.trim().length < 2) {
      setErrorMsg(
        language === 'en' ? 'Please enter your full name.' : 'කරුණාකර ඔබේ සම්පූර්ණ නම ඇතුළත් කරන්න.'
      );
      return;
    }
    if (cleanPhone.length < 9) {
      setErrorMsg(
        language === 'en'
          ? 'Please enter a valid phone number (e.g. +94 71 514 5500).'
          : 'කරුණාකර වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න.'
      );
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setErrorMsg(
        language === 'en'
          ? 'Please enter a valid email address.'
          : 'කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.'
      );
      return;
    }
    if (!date || !time) {
      setErrorMsg(
        language === 'en'
          ? 'Please select both a reservation date and preferred time.'
          : 'කරුණාකර දිනය සහ වේලාව තෝරන්න.'
      );
      return;
    }

    const newReceipt: ReservationReceipt = {
      referenceId: `SW-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      date,
      time,
      guests,
      requests: requests.trim(),
    };

    setReceipt(newReceipt);
    try {
      localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(newReceipt));
    } catch {
      // Ignore storage quota errors
    }

    setFullName('');
    setPhone('');
    setEmail('');
    setDate('');
    setTime('');
    setGuests('2 Guests');
    setRequests('');
  };

  const whatsappSummaryUrl = receipt
    ? `https://wa.me/94715145500?text=${encodeURIComponent(
        `Hello Southern Wave Restaurant! Following up on reservation request ${receipt.referenceId} for ${receipt.guests} on ${receipt.date} at ${receipt.time} under ${receipt.fullName}.`
      )}`
    : 'https://wa.me/94715145500';

  return (
    <section id="reserve" className="py-20 md:py-28 bg-primary-container text-on-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold text-tertiary-fixed-dim uppercase tracking-widest block mb-3">
              {t.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight font-medium text-on-primary mb-6 [text-wrap:balance]">
              {t.heading}
            </h2>
            <p className="text-lg text-on-primary/80 leading-relaxed mb-8">{t.subcopy}</p>

            <div className="bg-primary/50 p-6 rounded-xl border border-tertiary-fixed-dim/25 mb-8">
              <p className="text-sm text-tertiary-fixed leading-relaxed">
                <strong>{t.notePrefix}</strong> {t.noteBody}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+94715145500"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-tertiary-fixed-dim text-primary text-sm font-semibold hover:bg-tertiary-fixed transition-all duration-200 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {t.callBtn}
              </a>
              <a
                href="https://wa.me/94715145500"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-on-primary/40 text-on-primary text-sm font-semibold hover:bg-on-primary/10 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {t.whatsappBtn}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container-lowest text-on-surface p-8 md:p-10 rounded-xl ocean-shadow">
            {receipt ? (
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface-container-low text-secondary flex items-center justify-center shrink-0">
                    <CalendarCheck2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                      {language === 'en' ? 'Reference' : 'යොමු අංකය'}:{' '}
                      <span className="tabular-nums">{receipt.referenceId}</span>
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-primary-container mt-1">
                      {t.feedbackTitle}
                    </h3>
                    <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                      {t.feedbackBody}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-surface-container-low text-sm">
                  <div>
                    <span className="block text-xs text-on-surface-variant">{t.labels.fullName}</span>
                    <span className="font-semibold text-primary-container">{receipt.fullName}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-on-surface-variant">{t.labels.date}</span>
                    <span className="font-semibold text-primary-container tabular-nums">
                      {receipt.date}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-on-surface-variant">{t.labels.time}</span>
                    <span className="font-semibold text-primary-container tabular-nums">
                      {receipt.time}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-on-surface-variant">{t.labels.guests}</span>
                    <span className="font-semibold text-primary-container">{receipt.guests}</span>
                  </div>
                </div>

                {receipt.requests && (
                  <p className="text-sm text-on-surface-variant">
                    <strong className="text-primary-container">{t.labels.requests}:</strong>{' '}
                    {receipt.requests}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-secondary text-on-secondary text-sm font-semibold hover:bg-primary-container transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {language === 'en' ? 'Send Details via WhatsApp' : 'WhatsApp මගින් යවන්න'}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      try {
                        localStorage.removeItem(RESERVATION_STORAGE_KEY);
                      } catch {
                        // ignore
                      }
                    }}
                    className="px-5 py-3 rounded-lg border border-outline-variant text-sm font-semibold text-primary-container hover:bg-surface-container transition-colors cursor-pointer"
                  >
                    {language === 'en' ? 'Make Another Request' : 'වෙනත් ඉල්ලීමක් කරන්න'}
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="reservation-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {t.labels.fullName}
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.placeholders.fullName}
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {t.labels.phone}
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.placeholders.phone}
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="res-email"
                    className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {t.labels.email}
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.placeholders.email}
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {t.labels.date}
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={todayIso}
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {t.labels.time}
                  </label>
                  <select
                    id="res-time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  >
                    <option value="">{t.placeholders.selectTime}</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="01:30 PM">01:30 PM</option>
                    <option value="06:30 PM">06:30 PM</option>
                    <option value="07:30 PM">07:30 PM</option>
                    <option value="08:30 PM">08:30 PM</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {t.labels.guests}
                  </label>
                  <select
                    id="res-guests"
                    required
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  >
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="8+ Guests">8+ Guests</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-requests"
                    className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {t.labels.requests}
                  </label>
                  <input
                    id="res-requests"
                    type="text"
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    placeholder={t.placeholders.requests}
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="sm:col-span-2 text-sm text-error font-medium" role="alert">
                    {errorMsg}
                  </div>
                )}

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-lg bg-primary-container text-on-primary text-sm font-semibold tracking-wide hover:bg-secondary transition-all duration-200 active:scale-95 cursor-pointer"
                  >
                    {t.labels.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
