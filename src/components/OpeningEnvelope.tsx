import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EVENT_DETAILS, INVITATION_ASSETS } from '../data/eventDetails';
import { GoldenParticles } from './AmbientEffects';
import { GoldLotusDivider } from './RoyalOrnaments';

interface OpeningEnvelopeProps {
  onOpenStart: () => void;
  onRevealComplete: () => void;
}

type EnvelopePhase = 'idle' | 'seal' | 'flap' | 'card' | 'exit';

export function OpeningEnvelope({
  onOpenStart,
  onRevealComplete,
}: OpeningEnvelopeProps) {
  const [phase, setPhase] = useState<EnvelopePhase>('idle');

  const handleOpen = () => {
    if (phase !== 'idle') return;
    onOpenStart();
    setPhase('seal');
  };

  useEffect(() => {
    if (phase === 'idle') return;

    const timers: number[] = [];
    if (phase === 'seal') {
      timers.push(window.setTimeout(() => setPhase('flap'), 420));
    } else if (phase === 'flap') {
      timers.push(window.setTimeout(() => setPhase('card'), 780));
    } else if (phase === 'card') {
      timers.push(window.setTimeout(() => setPhase('exit'), 1080));
    } else if (phase === 'exit') {
      timers.push(window.setTimeout(() => onRevealComplete(), 750));
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [phase, onRevealComplete]);

  const isFlapOpen = phase === 'flap' || phase === 'card' || phase === 'exit';
  const isCardRising = phase === 'card' || phase === 'exit';
  const isSealBroken = phase !== 'idle';

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-ivory overflow-hidden px-5 py-8"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="Silver Jubilee Invitation Envelope"
    >
      {/* Subtle luxury handmade paper texture scaled to avoid deckle outer shadow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={INVITATION_ASSETS.ivoryTexture}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-[1.22] opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(250,245,236,0.18) 0%, rgba(242,231,210,0.68) 100%)',
          }}
        />
      </div>

      {/* Delicate double hairline page frame */}
      <div
        className="pointer-events-none absolute inset-3 sm:inset-6 border border-gold/35"
        aria-hidden="true"
      >
        <div className="absolute inset-1.5 border border-gold/20" />
      </div>

      {/* Watercolor royal floral corners blended seamlessly onto ivory */}
      <img
        src={INVITATION_ASSETS.floralCorner}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute -bottom-4 -left-4 w-44 sm:w-64 md:w-80 opacity-90 paper-blend-img select-none"
      />
      <img
        src={INVITATION_ASSETS.floralCorner}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute -top-4 -right-4 w-44 sm:w-64 md:w-80 rotate-180 opacity-85 paper-blend-img select-none"
      />

      {/* Ambient floating golden dust particles */}
      <GoldenParticles count={24} />

      {/* Center Stage */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-[440px]">
        {/* Opening Copy */}
        <motion.div
          className="text-center mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: phase === 'card' || phase === 'exit' ? 0 : 1,
            y: phase === 'card' || phase === 'exit' ? -14 : 0,
          }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-clean-sans text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-burgundy/80">
            Silver Jubilee Celebration
          </p>
          <h1 className="font-royal-serif text-3xl sm:text-4xl font-medium text-burgundy mt-2.5 tracking-wide [text-wrap:balance]">
            You Are Cordially Invited
          </h1>
          <GoldLotusDivider className="mt-3.5" />
        </motion.div>

        {/* 3D Interactive Envelope Container */}
        <div className="relative w-full max-w-[356px] sm:max-w-[396px] perspective-scene">
          {/* Intense Golden Light Spill emerging from inside the envelope */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[155%] h-[180%] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,244,205,0.92) 0%, rgba(226,188,104,0.52) 28%, rgba(226,188,104,0.12) 55%, transparent 72%)',
            }}
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{
              opacity: isFlapOpen ? (phase === 'card' ? 0.98 : 0.72) : 0,
              scale: isFlapOpen ? (phase === 'card' ? 1.38 : 1.02) : 0.55,
            }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          />

          {/* Envelope Outer Shadow Grounding */}
          <motion.div
            className="relative w-full aspect-[1.46/1] mx-auto preserve-3d"
            initial={{ opacity: 0, y: 26, scale: 0.94 }}
            animate={{
              opacity: 1,
              y: isCardRising ? 36 : 0,
              scale: phase === 'exit' ? 1.08 : 1,
            }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Soft floating floor shadow */}
            <div
              className="pointer-events-none absolute -bottom-5 left-[8%] right-[8%] h-8 rounded-full blur-xl opacity-35"
              style={{
                background:
                  'radial-gradient(ellipse at center, #3b0d19 0%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            {/* ENVELOPE BACK BASE (Deep Burgundy Linen Interior) */}
            <div className="absolute inset-0 rounded-[6px] burgundy-velvet border border-gold/55 shadow-2xl shadow-burgundy-dark/35 overflow-hidden">
              {/* Antique gold foil inner border */}
              <div className="absolute inset-[7px] rounded-[3px] border border-gold/30" />
              {/* Warm golden interior glow visible once flap opens */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 30%, #fff4cf 0%, #e5c273 35%, rgba(88,21,38,0) 78%)',
                }}
                animate={{ opacity: isFlapOpen ? 0.88 : 0.08 }}
                transition={{ duration: 0.7 }}
              />
            </div>

            {/* INNER INVITATION CARD (Glides smoothly upward out of pocket) */}
            <motion.div
              className="absolute left-[5%] right-[5%] top-[7%] bottom-[6%] rounded-[4px] bg-ivory border border-gold/60 shadow-xl flex flex-col items-center justify-center text-center px-5 py-4"
              style={{
                zIndex: isCardRising ? 22 : 6,
                backgroundImage:
                  'radial-gradient(circle at 50% 25%, #fffdf8 0%, #f5ebda 100%)',
              }}
              animate={{
                y:
                  phase === 'card'
                    ? '-58%'
                    : phase === 'exit'
                      ? '-88%'
                      : isFlapOpen
                        ? '-18%'
                        : '0%',
                scale: phase === 'card' ? 1.04 : phase === 'exit' ? 1.12 : 1,
                boxShadow: isCardRising
                  ? '0 28px 65px rgba(59,13,25,0.28), 0 0 42px rgba(235,204,132,0.55)'
                  : '0 6px 18px rgba(59,13,25,0.18)',
              }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-full h-full border border-gold/40 flex flex-col items-center justify-center px-3 py-2">
                <span className="font-royal-serif text-3xl sm:text-4xl font-semibold gold-foil-text leading-none">
                  25
                </span>
                <p className="font-clean-sans text-[9px] tracking-[0.28em] uppercase text-gold-dark mt-1">
                  Silver Jubilee
                </p>
                <div className="w-12 h-[1px] bg-gold/60 my-2" />
                <p className="font-royal-serif text-lg sm:text-xl font-medium text-burgundy leading-tight">
                  {EVENT_DETAILS.coupleLine1}
                </p>
                <span className="font-calligraphy text-base text-gold leading-none my-0.5">
                  &amp;
                </span>
                <p className="font-royal-serif text-lg sm:text-xl font-medium text-burgundy leading-tight">
                  {EVENT_DETAILS.coupleLine2}
                </p>
                <p className="font-clean-sans text-[9px] tracking-[0.2em] uppercase text-ink-muted mt-2 tabular-nums">
                  {EVENT_DETAILS.dateLabel}
                </p>
              </div>
            </motion.div>

            {/* ENVELOPE FRONT POCKET (Left, Right, Bottom folded ivory paper with burgundy trim) */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[6px] overflow-hidden"
              style={{ zIndex: 14 }}
              aria-hidden="true"
            >
              {/* Left Fold Triangle */}
              <div
                className="absolute inset-0 envelope-paper-linen"
                style={{
                  clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                  boxShadow: 'inset -1px 0 0 rgba(198,159,84,0.45)',
                }}
              />
              {/* Right Fold Triangle */}
              <div
                className="absolute inset-0 envelope-paper-linen"
                style={{
                  clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                  filter: 'brightness(0.975)',
                }}
              />
              {/* Bottom Fold Triangle */}
              <div
                className="absolute inset-0 envelope-paper-linen"
                style={{
                  clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                  filter: 'brightness(0.99)',
                }}
              />
              {/* SVG Fine Gold & Burgundy Geometric Pocket Seams */}
              <svg
                viewBox="0 0 400 274"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
              >
                {/* Soft fold depth shadows */}
                <path
                  d="M0 0 L200 142 L400 0"
                  stroke="rgba(88,21,38,0.16)"
                  strokeWidth="2"
                  fill="none"
                />
                {/* Burgundy & Gold diagonal V piping */}
                <path
                  d="M0 274 L200 132 L400 274"
                  stroke="#581526"
                  strokeWidth="1.2"
                  strokeOpacity="0.35"
                  fill="none"
                />
                <path
                  d="M14 274 L200 144 L386 274"
                  stroke="#C69F54"
                  strokeWidth="1.1"
                  strokeOpacity="0.65"
                  fill="none"
                />
                <rect
                  x="1"
                  y="1"
                  width="398"
                  height="272"
                  rx="5"
                  fill="none"
                  stroke="#C69F54"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                {/* Subtle bottom monogram corner */}
                <text
                  x="200"
                  y="246"
                  textAnchor="middle"
                  fill="#581526"
                  fillOpacity="0.72"
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: '11px',
                    letterSpacing: '0.26em',
                  }}
                >
                  DANGAYACH FAMILY · JAIPUR
                </text>
              </svg>
            </div>

            {/* 3D TOP TRIANGULAR FLAP (Burgundy Outer with Gold Foil Inner Lining) */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[56%] preserve-3d cursor-pointer"
              style={{
                transformOrigin: 'top center',
                zIndex: isFlapOpen ? 4 : 18,
              }}
              animate={{
                rotateX: isFlapOpen ? 176 : 0,
              }}
              transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleOpen}
            >
              {/* Front Outer Face of Flap (Rich Burgundy Velvet with Gold Foil Trim) */}
              <div
                className="absolute inset-0 backface-hidden"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(170deg, #6f1c31 0%, #501222 65%, #370a16 100%)',
                  filter: 'drop-shadow(0 8px 14px rgba(52,10,22,0.28))',
                }}
              >
                <svg
                  viewBox="0 0 400 154"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 L200 154 L400 0"
                    fill="none"
                    stroke="#E4CB89"
                    strokeWidth="2.4"
                    strokeOpacity="0.75"
                  />
                  <path
                    d="M22 0 L200 136 L378 0"
                    fill="none"
                    stroke="#C69F54"
                    strokeWidth="1"
                    strokeOpacity="0.6"
                  />
                  <path
                    d="M192 26 Q200 40 208 26"
                    fill="none"
                    stroke="#E4CB89"
                    strokeWidth="0.9"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>

              {/* Back Inner Lining of Flap (Gleaming Champagne Gold Foil) */}
              <div
                className="absolute inset-0 backface-hidden"
                style={{
                  transform: 'rotateX(180deg)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'linear-gradient(180deg, #d7b46a 0%, #f1dca3 52%, #c39a4b 100%)',
                }}
              >
                <svg
                  viewBox="0 0 400 154"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M26 0 L200 130 L374 0"
                    fill="none"
                    stroke="#6b1a2e"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </motion.div>

            {/* GOLDEN WAX SEAL (Clickable embossed crest) */}
            <AnimatePresence>
              {!isSealBroken && (
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Break golden wax seal to open invitation"
                  className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 w-[76px] h-[76px] sm:w-[82px] sm:h-[82px] rounded-full wax-seal-surface flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
                  style={{
                    // Subtle organic scalloped wax seal silhouette
                    borderRadius: '49% 51% 48% 52% / 51% 48% 52% 49%',
                  }}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.94 }}
                  exit={{
                    scale: [1, 1.32, 0],
                    opacity: [1, 0.9, 0],
                    rotate: 18,
                    filter: 'brightness(1.55)',
                    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                  }}
                >
                  {/* Inner stamped rim */}
                  <span className="flex flex-col items-center justify-center w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-full border border-burgundy/40 shadow-[inset_0_2px_4px_rgba(92,62,15,0.45)]">
                    <span className="font-royal-serif text-[10px] font-semibold tracking-[0.14em] text-burgundy-dark/90 leading-none">
                      S&amp;A
                    </span>
                    <span className="font-royal-serif text-xl font-bold text-burgundy-dark leading-none mt-0.5 tabular-nums">
                      25
                    </span>
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Radial flash on wax seal break */}
            <AnimatePresence>
              {phase === 'seal' && (
                <motion.span
                  className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 w-24 h-24 rounded-full border-2 border-gold-light"
                  initial={{ scale: 0.6, opacity: 1 }}
                  animate={{ scale: 2.35, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  aria-hidden="true"
                />
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Interactive Open Invitation Button */}
        <motion.div
          className="mt-10 sm:mt-12 flex flex-col items-center"
          initial={{ opacity: 0, y: 14 }}
          animate={{
            opacity: phase === 'idle' ? 1 : 0,
            y: phase === 'idle' ? 0 : 12,
            pointerEvents: phase === 'idle' ? 'auto' : 'none',
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            onClick={handleOpen}
            className="button-shimmer min-h-[50px] px-9 py-3.5 rounded-full burgundy-velvet border border-gold/75 text-gold-light font-clean-sans text-xs font-medium tracking-[0.26em] uppercase shadow-xl shadow-burgundy/25 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 whitespace-nowrap"
          >
            Open Invitation
          </button>
          <p className="font-calligraphy text-lg text-ink-muted/85 mt-3.5">
            Tap the seal or button to unveil
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
