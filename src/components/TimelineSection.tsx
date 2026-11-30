import {useRef} from 'react';
import {motion, useScroll, useSpring} from 'motion/react';
import {Clock, MapPin, Sparkles, Flame, Utensils, Home, Sun} from 'lucide-react';
import {
  MAIN_WEDDING_EVENTS,
  PRE_WEDDING_EVENTS,
  type WeddingEventItem,
} from '../data/weddingData';
import {OrnamentalDivider} from './OrnamentalDivider';

function EventMotifIcon({motif}: {motif: WeddingEventItem['motif']}) {
  switch (motif) {
    case 'rice':
      return <Sparkles className="w-4 h-4 text-[#2D0912]" />;
    case 'ganesha':
      return <Sun className="w-4 h-4 text-[#2D0912]" />;
    case 'home':
      return <Home className="w-4 h-4 text-[#2D0912]" />;
    case 'mehandi':
      return <Sparkles className="w-4 h-4 text-[#2D0912]" />;
    case 'baraat':
      return <Sparkles className="w-4 h-4 text-[#2D0912]" />;
    case 'dinner':
      return <Utensils className="w-4 h-4 text-[#2D0912]" />;
    case 'phere':
      return <Flame className="w-4 h-4 text-[#2D0912]" />;
  }
}

function TimelineCard({
  event,
  index,
}: {
  event: WeddingEventItem;
  index: number;
}) {
  const isRightOnDesktop = index % 2 === 1;

  return (
    <motion.div
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-40px'}}
      transition={{duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
      className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-10 items-center`}
    >
      {/* Center Spine Node */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-4 md:top-1/2 md:-translate-y-1/2 z-20 w-9 h-9 rounded-full bg-gold-foil border-2 border-[#FFF1C2]/70 shadow-[0_0_20px_rgba(200,155,60,0.5)] flex items-center justify-center">
        <EventMotifIcon motif={event.motif} />
      </div>

      {/* Card Body positioned left or right on desktop */}
      <div
        className={`${
          isRightOnDesktop
            ? 'md:col-start-2 md:text-left'
            : 'md:col-start-1 md:text-right'
        }`}
      >
        <div className="rounded-2xl border border-[#C89B3C]/40 bg-gradient-to-b from-[#450D1C]/85 to-[#2B0710]/95 p-5 sm:p-6 shadow-[0_14px_32px_rgba(0,0,0,0.4)] hover:border-[#EBD08A]/70 transition-colors">
          <h4 className="font-serif-royal text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#F6E3AC]">
            {event.name}
          </h4>

          <div
            className={`mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#FAF4EA]/90 ${
              isRightOnDesktop ? 'md:justify-start' : 'md:justify-end'
            }`}
          >
            {event.date && (
              <>
                <span className="font-serif-royal text-base sm:text-lg text-[#EBD08A]">
                  {event.date}
                </span>
                <span aria-hidden="true" className="text-[#C89B3C]">
                  ·
                </span>
              </>
            )}
            <span className="inline-flex items-center gap-1.5 font-sans-clean text-xs sm:text-sm font-medium tracking-wider text-[#FAF4EA]">
              <Clock className="w-3.5 h-3.5 text-[#EBD08A]" />
              {event.time}
            </span>
            {event.note && (
              <>
                <span aria-hidden="true" className="text-[#C89B3C]">
                  ·
                </span>
                <span className="font-sans-clean text-xs text-[#D9A79C]">
                  {event.note}
                </span>
              </>
            )}
          </div>

          {event.venue && (
            <p
              className={`mt-3 pt-2.5 border-t border-[#C89B3C]/20 flex items-center gap-1.5 text-xs sm:text-sm text-[#D9A79C] ${
                isRightOnDesktop ? 'md:justify-start' : 'md:justify-end'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-[#EBD08A] shrink-0" />
              <span>{event.venue}</span>
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, {stiffness: 90, damping: 24});

  return (
    <section
      id="schedule"
      className="relative py-14 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-20">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.75}}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="font-sans-clean text-xs uppercase tracking-[0.28em] text-[#EBD08A]/85">
            Auspicious Celebrations
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-foil mt-2">
            Wedding Events &amp; Ceremonies
          </h2>
        </motion.div>

        {/* Pre-Wedding Ceremonies Group */}
        <div className="mb-14 sm:mb-20">
          <div className="text-center mb-10">
            <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#F6E3AC] tracking-wide">
              Pre-Wedding Functions
            </h3>
          </div>

          <div ref={containerRef} className="relative">
            {/* Vertical Spine Background + Scroll Animated Gold Line */}
            <div
              aria-hidden="true"
              className="absolute left-[17px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-[#C89B3C]/20"
            />
            <motion.div
              aria-hidden="true"
              style={{scaleY, transformOrigin: 'top'}}
              className="absolute left-[17px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#EBD08A] via-[#C89B3C] to-[#D9A79C]"
            />

            <div className="space-y-6 sm:space-y-8">
              {PRE_WEDDING_EVENTS.map((event, idx) => (
                <TimelineCard key={event.id} event={event} index={idx} />
              ))}
            </div>
          </div>
        </div>

        <OrnamentalDivider variant="floral" className="my-12" />

        {/* Main Wedding Day Events */}
        <div className="mt-10">
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.7}}
            className="text-center mb-10"
          >
            <p className="font-sans-clean text-xs uppercase tracking-[0.28em] text-[#EBD08A]">
              The Wedding Day
            </p>
            <h3 className="font-serif-royal text-3xl sm:text-4xl font-bold text-gold-foil mt-1.5 tracking-[0.06em]">
              11 DECEMBER 2026
            </h3>
            <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-[#D9A79C] mt-2.5">
              <MapPin className="w-4 h-4 text-[#EBD08A] shrink-0" />
              <span>Entertainment Paradise, Peacock Lawn, JLN Marg, Tonk Road, Jaipur</span>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {MAIN_WEDDING_EVENTS.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{opacity: 0, y: 22}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.7, delay: idx * 0.1}}
                className="rounded-2xl border border-[#C89B3C]/50 bg-gradient-to-b from-[#4D1020]/90 to-[#2B0710]/95 p-6 sm:p-7 text-center shadow-[0_16px_38px_rgba(0,0,0,0.45)] flex flex-col items-center justify-between"
              >
                <div className="w-11 h-11 rounded-full bg-gold-foil flex items-center justify-center mb-4 shadow-md">
                  <EventMotifIcon motif={event.motif} />
                </div>
                <h4 className="font-serif-royal text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#F6E3AC]">
                  {event.name}
                </h4>
                <div className="w-12 h-[1px] bg-[#C89B3C]/50 my-3" />
                <p className="font-sans-clean text-sm font-semibold tracking-[0.18em] text-[#EBD08A] uppercase">
                  {event.time}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <OrnamentalDivider variant="lotus" className="mt-14" />
      </div>
    </section>
  );
}
