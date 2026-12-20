import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EVENT_DETAILS, INVITATION_ASSETS } from '../data/eventDetails';
import { GoldLotusDivider, MughalArchCrown } from './RoyalOrnaments';

interface HeroInvitationProps {
  revealed: boolean;
}

export function HeroInvitation({ revealed }: HeroInvitationProps) {
  const easeRoyal: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      id="invitation"
      className="relative min-h-[100svh] flex items-center justify-center px-4 py-12 sm:px-8 sm:py-16 overflow-hidden"
    >
      {/* Royal Invitation Folio Card */}
      <motion.div
        className="relative w-full max-w-[680px] lg:max-w-[780px] mx-auto bg-ivory/92 backdrop-blur-[2px] border border-gold/55 shadow-[0_24px_70px_-20px_rgba(74,17,33,0.16)] overflow-hidden"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.95, ease: easeRoyal }}
      >
        {/* Subtle inner double hairline frame */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-4 border border-gold/35"
          aria-hidden="true"
        >
          <div className="absolute inset-1 border border-gold/15" />
        </div>

        {/* Corner Watercolor Floral Artwork blended cleanly onto ivory */}
        <img
          src={INVITATION_ASSETS.floralCorner}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute -top-3 -right-3 w-36 sm:w-52 md:w-60 rotate-180 opacity-85 paper-blend-img select-none"
        />
        <img
          src={INVITATION_ASSETS.floralCorner}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute -bottom-3 -left-3 w-36 sm:w-52 md:w-60 opacity-85 paper-blend-img select-none"
        />

        {/* Invitation Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 py-12 sm:px-14 sm:py-16">
          {/* Mughal Scalloped Arch Crown */}
          <motion.div
            className="w-full mb-5"
            initial={{ opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.12, ease: easeRoyal }}
          >
            <MughalArchCrown />
          </motion.div>

          {/* Occasion Kicker */}
          <motion.p
            className="font-clean-sans text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-gold-dark"
            initial={{ opacity: 0, y: 10 }}
            animate={revealed ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.2, ease: easeRoyal }}
          >
            {EVENT_DETAILS.occasion} · {EVENT_DETAILS.subtitle}
          </motion.p>

          {/* Headline */}
          <motion.h1
            className="font-royal-serif text-2xl sm:text-3xl md:text-[34px] font-medium text-burgundy leading-snug max-w-lg mt-3 [text-wrap:balance]"
            initial={{ opacity: 0, y: 14 }}
            animate={revealed ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.28, ease: easeRoyal }}
          >
            {EVENT_DETAILS.headline}
          </motion.h1>

          {/* Silver Jubilee Emblem (Wreath + Animated 25 Crest) */}
          <motion.div
            className="relative w-56 h-56 sm:w-68 sm:h-68 flex items-center justify-center my-6 sm:my-7"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={revealed ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.05, delay: 0.36, ease: easeRoyal }}
          >
            {/* Delicate rotating outer orbital ring */}
            <motion.svg
              viewBox="0 0 260 260"
              className="pointer-events-none absolute inset-0 w-full h-full text-gold/45"
              animate={{ rotate: 360 }}
              transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <circle
                cx="130"
                cy="130"
                r="122"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeDasharray="2 7"
              />
            </motion.svg>

            {/* Hand-painted symmetrical floral wreath illustration */}
            <img
              src={INVITATION_ASSETS.jubileeWreath}
              alt="Ornate golden floral Silver Jubilee wreath"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain paper-blend-img select-none"
            />

            {/* Animated 25 inside wreath center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
              <span className="font-royal-serif text-[64px] sm:text-[78px] font-semibold leading-none tracking-tight silver-gold-text tabular-nums drop-shadow-[0_2px_10px_rgba(198,159,84,0.22)]">
                25
              </span>
              <span className="font-clean-sans text-[9px] sm:text-[10px] font-medium tracking-[0.28em] uppercase text-burgundy/80 mt-1">
                Years
              </span>
            </div>
          </motion.div>

          {/* Couple Names */}
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 18 }}
            animate={revealed ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.48, ease: easeRoyal }}
          >
            <h2 className="font-royal-serif text-[34px] sm:text-[48px] md:text-[52px] font-semibold text-burgundy tracking-[0.02em] leading-[1.08]">
              {EVENT_DETAILS.coupleLine1}
            </h2>
            <span
              className="font-calligraphy text-3xl sm:text-4xl gold-foil-text leading-none my-1.5"
              aria-label="and"
            >
              &amp;
            </span>
            <h2 className="font-royal-serif text-[34px] sm:text-[48px] md:text-[52px] font-semibold text-burgundy tracking-[0.02em] leading-[1.08]">
              {EVENT_DETAILS.coupleLine2}
            </h2>
          </motion.div>

          {/* Romantic Calligraphy Quote */}
          <motion.p
            className="font-calligraphy text-[26px] sm:text-[32px] text-burgundy-light/95 leading-snug max-w-md mt-6"
            initial={{ opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.6, ease: easeRoyal }}
          >
            &ldquo;{EVENT_DETAILS.romanticQuote}&rdquo;
          </motion.p>

          <GoldLotusDivider className="mt-7 mb-5" />

          {/* Clean Unboxed Metadata Strip */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-clean-sans text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-ink-muted tabular-nums"
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.72 }}
          >
            <span>26 December 2026</span>
            <span aria-hidden="true" className="text-gold">
              ·
            </span>
            <span>5:00 PM Onwards</span>
            <span aria-hidden="true" className="text-gold">
              ·
            </span>
            <span>Jaipur, Rajasthan</span>
          </motion.div>

          {/* Subtle Scroll Indicator */}
          <motion.a
            href="#journey"
            aria-label="Scroll to A Journey of Love"
            className="mt-8 flex flex-col items-center gap-1 text-gold-dark/80 hover:text-burgundy transition-colors min-h-[44px] min-w-[44px] justify-center"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="font-clean-sans text-[10px] tracking-[0.24em] uppercase">
              Explore
            </span>
            <ChevronDown className="w-4 h-4" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
