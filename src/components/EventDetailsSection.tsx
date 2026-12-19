import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import {
  EVENT_DETAILS,
  INVITATION_ASSETS,
  downloadCalendarInvite,
} from '../data/eventDetails';
import { AnimatedLocationPin, GoldLotusDivider } from './RoyalOrnaments';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasArrived: boolean;
}

function getCountdown(): CountdownParts {
  const target = new Date(EVENT_DETAILS.eventIsoStart).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasArrived: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    hasArrived: false,
  };
}

export function EventDetailsSection() {
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdown());
  const [calendarSaved, setCalendarSaved] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleSaveCalendar = () => {
    downloadCalendarInvite();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3200);
  };

  const easeRoyal: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      id="details"
      className="relative py-16 sm:py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-10 sm:mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: easeRoyal }}
        >
          <p className="font-clean-sans text-[11px] font-medium tracking-[0.28em] uppercase text-gold-dark">
            Royal Celebration
          </p>
          <h2 className="font-royal-serif text-3xl sm:text-5xl font-medium text-burgundy mt-2">
            Evening Itinerary &amp; Venue
          </h2>
          <GoldLotusDivider className="mt-4" />
        </motion.div>

        {/* Luxury Split Event Details Card */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-ivory border border-gold/55 shadow-[0_26px_70px_-24px_rgba(74,17,33,0.2)] overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: easeRoyal }}
        >
          {/* Left Twilight Courtyard Photography Panel */}
          <div className="relative lg:col-span-5 min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-burgundy-dark overflow-hidden">
            <img
              src={INVITATION_ASSETS.venueCourtyard}
              alt="Candlelit royal heritage courtyard at twilight in Jaipur"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/90 via-burgundy-dark/30 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-ivory">
              <p className="font-clean-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold-light">
                Jaipur · Rajasthan
              </p>
              <p className="font-royal-serif text-2xl sm:text-3xl font-medium text-ivory mt-1">
                {EVENT_DETAILS.venueName}
              </p>
              <p className="font-calligraphy text-2xl text-gold-light/95 mt-0.5">
                Under the winter starlight
              </p>
            </div>
          </div>

          {/* Right Cream Details Folio */}
          <div className="relative lg:col-span-7 p-7 sm:p-11 lg:p-12 flex flex-col justify-between text-center bg-ivory">
            {/* Inner subtle hairline border */}
            <div
              className="pointer-events-none absolute inset-3 border border-gold/25"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center">
              {/* Save the Date */}
              <div>
                <p className="font-clean-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-gold-dark">
                  Save The Date
                </p>
                <p className="font-royal-serif text-[32px] sm:text-[40px] font-semibold text-burgundy leading-tight mt-1.5 tabular-nums">
                  {EVENT_DETAILS.dateLabel}
                </p>
                <p className="font-calligraphy text-2xl text-ink-muted/90">
                  {EVENT_DETAILS.dayOfWeek}
                </p>
              </div>

              {/* Subtle Live Countdown */}
              {!countdown.hasArrived ? (
                <div className="mt-5 grid grid-cols-4 gap-3 sm:gap-5 w-full max-w-[340px] py-3.5 border-t border-b border-gold/25">
                  {[
                    { value: countdown.days, label: 'Days' },
                    { value: countdown.hours, label: 'Hrs' },
                    { value: countdown.minutes, label: 'Min' },
                    { value: countdown.seconds, label: 'Sec' },
                  ].map((unit) => (
                    <div key={unit.label} className="flex flex-col items-center">
                      <span className="font-royal-serif text-2xl sm:text-[26px] font-semibold text-burgundy leading-none tabular-nums">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="font-clean-sans text-[9px] tracking-[0.2em] uppercase text-ink-muted mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 py-3 border-t border-b border-gold/25 w-full max-w-[320px]">
                  <p className="font-calligraphy text-2xl text-gold-dark">
                    The Celebration Begins Today
                  </p>
                </div>
              )}

              {/* Dinner Time */}
              <div className="mt-7">
                <p className="font-clean-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-gold-dark">
                  Dinner
                </p>
                <p className="font-royal-serif text-2xl sm:text-3xl font-semibold text-burgundy mt-1 tabular-nums">
                  {EVENT_DETAILS.dinnerTime}
                </p>
              </div>

              <div className="w-16 h-[1px] bg-gold/45 my-6" aria-hidden="true" />

              {/* Venue + Animated Pin */}
              <div className="flex flex-col items-center">
                <AnimatedLocationPin className="mb-1.5" />
                <p className="font-clean-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-gold-dark">
                  Venue
                </p>
                <h3 className="font-royal-serif text-3xl font-semibold text-burgundy mt-1">
                  {EVENT_DETAILS.venueName}
                </h3>
                <p className="font-royal-serif text-xl text-ink-muted mt-0.5">
                  {EVENT_DETAILS.venueAddressLine1}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md">
                <a
                  href={EVENT_DETAILS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-shimmer w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full burgundy-velvet border border-gold/70 text-gold-light font-clean-sans text-[11px] font-medium tracking-[0.22em] uppercase shadow-lg shadow-burgundy/20 hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Get Directions</span>
                </a>
                <button
                  type="button"
                  onClick={handleSaveCalendar}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-transparent border border-burgundy/35 text-burgundy font-clean-sans text-[11px] font-medium tracking-[0.18em] uppercase hover:bg-burgundy/5 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <CalendarPlus className="w-4 h-4 shrink-0" />
                  <span>{calendarSaved ? 'Saved' : 'Save Date'}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
