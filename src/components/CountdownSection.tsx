import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {WEDDING_COUNTDOWN_CONFIG} from '../data/weddingData';
import {OrnamentalDivider} from './OrnamentalDivider';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true};
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {days, hours, minutes, seconds, isComplete: false};
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(WEDDING_COUNTDOWN_CONFIG.targetIsoIST),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_COUNTDOWN_CONFIG.targetIsoIST));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    {label: 'Days', value: timeLeft.days},
    {label: 'Hours', value: timeLeft.hours},
    {label: 'Minutes', value: timeLeft.minutes},
    {label: 'Seconds', value: timeLeft.seconds},
  ];

  return (
    <section
      id="countdown"
      className="relative py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center relative z-20">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.75}}
        >
          <p className="font-sans-clean text-xs uppercase tracking-[0.28em] text-[#EBD08A]/85">
            Counting Every Moment
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-foil mt-2">
            The Celebration Begins In
          </h2>
          <p className="font-sans-clean text-xs sm:text-sm text-[#FAF4EA]/70 mt-2">
            {WEDDING_COUNTDOWN_CONFIG.displayLabel}
          </p>
        </motion.div>

        {timeLeft.isComplete ? (
          <motion.div
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.8}}
            className="mt-10 rounded-2xl border border-[#C89B3C]/65 bg-gradient-to-b from-[#4A0E1E]/90 to-[#2E0812]/95 px-6 py-10 sm:py-12 shadow-[0_20px_50px_rgba(0,0,0,0.45)] max-w-2xl mx-auto"
          >
            <p className="font-script text-4xl sm:text-5xl text-gold-foil">
              Shubh Vivah
            </p>
            <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#FAF4EA] mt-3">
              The Wedding Celebration Has Arrived!
            </h3>
            <p className="font-sans-clean text-sm text-[#EBD08A]/85 mt-2">
              Kanishka &amp; Rachit · 11 December 2026 · Jaipur
            </p>
          </motion.div>
        ) : (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 max-w-3xl mx-auto">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.65, delay: idx * 0.08}}
                className="relative rounded-2xl border border-[#C89B3C]/45 bg-gradient-to-b from-[#450D1C]/90 to-[#29060F]/95 px-4 py-6 sm:py-8 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              >
                <div className="absolute inset-x-4 top-2 h-[1px] bg-gradient-to-r from-transparent via-[#EBD08A]/40 to-transparent" />
                <div className="font-serif-royal text-4xl sm:text-5xl md:text-6xl font-bold text-gold-foil tabular-nums leading-none">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="font-sans-clean text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#EBD08A]/85 mt-3">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <OrnamentalDivider variant="crest" className="mt-12" />
      </div>
    </section>
  );
}
