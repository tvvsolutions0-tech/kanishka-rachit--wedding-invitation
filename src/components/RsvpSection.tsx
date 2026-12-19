import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Minus, Plus, RotateCcw, Share2, X } from 'lucide-react';
import { EVENT_DETAILS, INVITATION_ASSETS } from '../data/eventDetails';
import { GoldLotusDivider } from './RoyalOrnaments';

interface SavedRsvp {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  message: string;
  submittedAt: string;
}

const RSVP_STORAGE_KEY = 'dangayach_silver_jubilee_rsvp_v1';

interface RsvpSectionProps {
  onCelebrate: () => void;
  onReplayEnvelope: () => void;
}

export function RsvpSection({ onCelebrate, onReplayEnvelope }: RsvpSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [savedRsvp, setSavedRsvp] = useState<SavedRsvp | null>(null);
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [shareFeedback, setShareFeedback] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedRsvp;
        if (parsed?.name) {
          setSavedRsvp(parsed);
          setName(parsed.name);
          setAttending(parsed.attending);
          setGuests(parsed.guests || 2);
          setMessage(parsed.message || '');
        }
      }
    } catch {
      // Ignore storage errors on restricted mobile browsers
    }
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter your name to confirm your response.');
      return;
    }

    const record: SavedRsvp = {
      name: trimmedName,
      attending,
      guests: attending === 'yes' ? guests : 0,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues
    }

    setSavedRsvp(record);
    setError('');
    setModalOpen(false);
    onCelebrate();
  };

  const handleShare = async () => {
    const shareData = {
      title: `${EVENT_DETAILS.coupleShort} — 25th Wedding Anniversary`,
      text: `You are cordially invited to celebrate 25 years of ${EVENT_DETAILS.coupleShort} on 26 December 2026 at ${EVENT_DETAILS.fullVenueAddress}.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled share dialog
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('Link Copied');
      window.setTimeout(() => setShareFeedback(''), 2600);
    } catch {
      setShareFeedback('Ready to Share');
      window.setTimeout(() => setShareFeedback(''), 2600);
    }
  };

  const easeRoyal: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      id="rsvp"
      className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-8 overflow-hidden"
    >
      <motion.div
        className="relative max-w-3xl mx-auto bg-ivory/95 border border-gold/55 shadow-[0_24px_64px_-22px_rgba(74,17,33,0.18)] px-6 py-12 sm:px-14 sm:py-16 text-center overflow-hidden"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: easeRoyal }}
      >
        {/* Double inner border */}
        <div
          className="pointer-events-none absolute inset-3 border border-gold/30"
          aria-hidden="true"
        />

        {/* Delicate corner floral flourishes */}
        <img
          src={INVITATION_ASSETS.floralCorner}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute -bottom-4 -left-4 w-32 sm:w-44 opacity-75 paper-blend-img select-none"
        />
        <img
          src={INVITATION_ASSETS.floralCorner}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute -top-4 -right-4 w-32 sm:w-44 rotate-180 opacity-75 paper-blend-img select-none"
        />

        <div className="relative z-10 flex flex-col items-center">
          <p className="font-clean-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-gold-dark">
            RSVP
          </p>

          <h2 className="font-royal-serif text-3xl sm:text-[42px] font-medium text-burgundy leading-snug max-w-md mt-3 [text-wrap:balance]">
            {EVENT_DETAILS.rsvpTitle}
          </h2>

          <GoldLotusDivider className="my-6" />

          <p className="font-calligraphy text-3xl sm:text-[36px] text-ink-muted leading-none">
            {EVENT_DETAILS.rsvpSignOff}
          </p>
          <p className="font-royal-serif text-3xl sm:text-4xl font-semibold text-burgundy tracking-wide mt-2">
            {EVENT_DETAILS.rsvpFamily}
          </p>

          {/* Confirmed State or Confirm Button */}
          {savedRsvp ? (
            <motion.div
              className="mt-8 w-full max-w-md border-t border-b border-gold/35 py-5 px-4 flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <div className="inline-flex items-center gap-2 text-burgundy font-clean-sans text-xs font-medium tracking-[0.2em] uppercase">
                <Check className="w-4 h-4 text-gold-dark" />
                <span>
                  {savedRsvp.attending === 'yes'
                    ? 'Presence Confirmed'
                    : 'Warm Wishes Received'}
                </span>
              </div>
              <p className="font-royal-serif text-xl text-ink mt-2">
                Thank you, <span className="font-semibold">{savedRsvp.name}</span>
                {savedRsvp.attending === 'yes' &&
                  ` · ${savedRsvp.guests} ${savedRsvp.guests === 1 ? 'Guest' : 'Guests'}`}
              </p>
              {savedRsvp.message && (
                <p className="font-royal-serif text-base italic text-ink-muted mt-1.5 max-w-sm">
                  &ldquo;{savedRsvp.message}&rdquo;
                </p>
              )}
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="mt-4 font-clean-sans text-[10px] font-medium tracking-[0.22em] uppercase text-gold-dark hover:text-burgundy underline underline-offset-4 cursor-pointer min-h-[36px] px-3"
              >
                Update Response
              </button>
            </motion.div>
          ) : (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="button-shimmer mt-9 inline-flex items-center justify-center min-h-[50px] px-10 py-3.5 rounded-full burgundy-velvet border border-gold/75 text-gold-light font-clean-sans text-xs font-medium tracking-[0.24em] uppercase shadow-xl shadow-burgundy/25 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              Confirm RSVP
            </button>
          )}
        </div>
      </motion.div>

      {/* Quiet Discreet Footer */}
      <footer className="max-w-3xl mx-auto mt-10 flex flex-col items-center gap-4 text-center">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 font-clean-sans text-[11px] font-medium tracking-[0.2em] uppercase text-ink-muted hover:text-burgundy transition-colors cursor-pointer whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{shareFeedback || 'Share Invitation'}</span>
          </button>
          <span aria-hidden="true" className="text-gold/60">
            ·
          </span>
          <button
            type="button"
            onClick={onReplayEnvelope}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 font-clean-sans text-[11px] font-medium tracking-[0.2em] uppercase text-ink-muted hover:text-burgundy transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Envelope</span>
          </button>
        </div>
        <p className="font-royal-serif text-base italic text-ink-muted/80">
          {EVENT_DETAILS.coupleShort} · Silver Jubilee · 26 December 2026
        </p>
      </footer>

      {/* Mobile-First Bottom Sheet / Centered Luxury RSVP Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-burgundy-dark/55 backdrop-blur-xs p-0 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              className="relative w-full sm:max-w-md bg-ivory rounded-t-3xl sm:rounded-xl border border-gold/55 shadow-2xl px-6 pt-5 pb-8 sm:p-8 max-h-[90svh] overflow-y-auto"
              initial={{ y: '100%', opacity: 0.6 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ duration: 0.36, ease: easeRoyal }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="rsvp-modal-title"
            >
              {/* Mobile drag indicator */}
              <div
                className="sm:hidden w-10 h-1 rounded-full bg-gold/45 mx-auto mb-4"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close RSVP form"
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-ink-muted hover:text-burgundy cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <p className="font-clean-sans text-[10px] font-semibold tracking-[0.28em] uppercase text-gold-dark">
                  Silver Jubilee RSVP
                </p>
                <h3
                  id="rsvp-modal-title"
                  className="font-royal-serif text-3xl font-semibold text-burgundy mt-1"
                >
                  Confirm Your Presence
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-clean-sans text-[11px] font-medium tracking-[0.18em] uppercase text-ink-muted mb-2"
                  >
                    Your Name / Family Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g., Rajesh & Meera Sharma"
                    className="w-full min-h-[48px] px-4 rounded-lg bg-white/75 border border-gold/45 text-ink font-royal-serif text-lg placeholder:text-ink-muted/50 focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy"
                  />
                  {error && (
                    <p className="text-xs text-burgundy mt-1.5 font-clean-sans">
                      {error}
                    </p>
                  )}
                </div>

                {/* Attendance Toggle */}
                <div>
                  <span className="block font-clean-sans text-[11px] font-medium tracking-[0.18em] uppercase text-ink-muted mb-2">
                    Will You Join Us?
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-parchment/60 border border-gold/30">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`min-h-[44px] px-3 rounded-md font-clean-sans text-[11px] font-medium tracking-[0.12em] uppercase transition-all cursor-pointer ${
                        attending === 'yes'
                          ? 'burgundy-velvet text-gold-light shadow-sm'
                          : 'text-ink-muted hover:text-burgundy'
                      }`}
                    >
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`min-h-[44px] px-3 rounded-md font-clean-sans text-[11px] font-medium tracking-[0.12em] uppercase transition-all cursor-pointer ${
                        attending === 'no'
                          ? 'burgundy-velvet text-gold-light shadow-sm'
                          : 'text-ink-muted hover:text-burgundy'
                      }`}
                    >
                      Sending Wishes
                    </button>
                  </div>
                </div>

                {/* Guest Count Stepper */}
                {attending === 'yes' && (
                  <div className="flex items-center justify-between py-2 border-t border-b border-gold/25">
                    <span className="font-clean-sans text-[11px] font-medium tracking-[0.18em] uppercase text-ink-muted">
                      Number of Guests
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center text-burgundy hover:bg-gold/15 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-royal-serif text-2xl font-semibold text-burgundy w-7 text-center tabular-nums">
                        {guests}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        onClick={() => setGuests((g) => Math.min(12, g + 1))}
                        className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center text-burgundy hover:bg-gold/15 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Blessings Note */}
                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block font-clean-sans text-[11px] font-medium tracking-[0.18em] uppercase text-ink-muted mb-2"
                  >
                    Blessings or Note (Optional)
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your warm wishes for Shyam & Anita..."
                    className="w-full px-4 py-3 rounded-lg bg-white/75 border border-gold/45 text-ink font-royal-serif text-lg placeholder:text-ink-muted/50 focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="button-shimmer w-full min-h-[50px] rounded-full burgundy-velvet border border-gold/75 text-gold-light font-clean-sans text-xs font-medium tracking-[0.24em] uppercase shadow-lg shadow-burgundy/25 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                >
                  Send Confirmation
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
