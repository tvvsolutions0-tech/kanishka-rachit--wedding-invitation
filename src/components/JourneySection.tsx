import { motion } from 'framer-motion';
import { EVENT_DETAILS, JOURNEY_MILESTONES } from '../data/eventDetails';
import { GoldLotusDivider } from './RoyalOrnaments';

export function JourneySection() {
  const easeRoyal: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      id="journey"
      className="relative py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle warm radial glow behind the 25 centerpiece */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(228,203,137,0.34) 0%, rgba(198,142,134,0.12) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Large Animated "25" */}
        <motion.div
          className="relative inline-flex flex-col items-center justify-center mb-4"
          initial={{ opacity: 0, scale: 0.82 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, ease: easeRoyal }}
        >
          <span
            className="font-royal-serif font-semibold leading-none tracking-[-0.04em] gold-foil-text tabular-nums select-none"
            style={{ fontSize: 'clamp(6.25rem, 20vw, 10.5rem)' }}
          >
            25
          </span>
          <span className="font-clean-sans text-[10px] sm:text-xs font-medium tracking-[0.34em] uppercase text-burgundy/75 -mt-1">
            Glorious Years · 2001 – 2026
          </span>
        </motion.div>

        {/* Calligraphy Title */}
        <motion.h2
          className="font-calligraphy text-[44px] sm:text-[58px] text-burgundy leading-tight mt-4"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, delay: 0.12, ease: easeRoyal }}
        >
          {EVENT_DETAILS.journeyTitle}
        </motion.h2>

        <GoldLotusDivider className="my-6" />

        {/* Romantic Prose */}
        <motion.p
          className="font-royal-serif text-xl sm:text-[23px] leading-[1.7] text-ink/90 max-w-2xl mx-auto italic"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, delay: 0.2, ease: easeRoyal }}
        >
          &ldquo;{EVENT_DETAILS.journeyBody}&rdquo;
        </motion.p>

        {/* Clean Unboxed 3-Chapter Timeline Strip */}
        <motion.div
          className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-b border-gold/35"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.25, ease: easeRoyal }}
        >
          {JOURNEY_MILESTONES.map((milestone, index) => (
            <div
              key={milestone.year}
              className={`px-6 py-8 sm:py-10 flex flex-col items-center text-center ${
                index > 0
                  ? 'border-t md:border-t-0 md:border-l border-gold/25'
                  : ''
              }`}
            >
              <span className="font-royal-serif text-3xl sm:text-4xl font-semibold gold-foil-text-static tabular-nums leading-none">
                {milestone.year}
              </span>
              <h3 className="font-clean-sans text-[11px] font-medium tracking-[0.24em] uppercase text-burgundy mt-3">
                {milestone.title}
              </h3>
              <p className="font-royal-serif text-lg leading-relaxed text-ink-muted mt-2.5 max-w-[260px]">
                {milestone.caption}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
