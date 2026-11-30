import {motion} from 'motion/react';
import {RotateCcw} from 'lucide-react';
import {INVITATION_DETAILS, WEDDING_ASSETS} from '../data/weddingData';
import {ImageWithFallback} from './ImageWithFallback';

interface ThankYouSectionProps {
  onReplayEnvelope: () => void;
}

export function ThankYouSection({onReplayEnvelope}: ThankYouSectionProps) {
  return (
    <footer className="relative pt-12 pb-20 sm:pb-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center relative z-20">
        {/* Animated Golden Ganesha Emblem */}
        <motion.div
          initial={{opacity: 0, scale: 0.9}}
          whileInView={{opacity: 1, scale: 1}}
          viewport={{once: true}}
          transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
          className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-8 flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-[#C89B3C]/20 blur-xl animate-pulse" />
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[#C89B3C]/70 shadow-[0_0_32px_rgba(200,155,60,0.3)] bg-[#3B0B17]">
            <ImageWithFallback
              src={WEDDING_ASSETS.ganeshaEmblem}
              alt="Golden Lord Ganesha Blessing"
              fallbackTitle="Blessings"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.8}}
          className="font-serif-royal text-lg sm:text-2xl tracking-[0.09em] text-[#FAF4EA] leading-relaxed max-w-2xl mx-auto"
        >
          {INVITATION_DETAILS.thankYou.message}
        </motion.p>

        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.8, delay: 0.15}}
          className="mt-10 space-y-1.5"
        >
          <p className="font-sans-clean text-xs uppercase tracking-[0.32em] text-[#D9A79C]">
            {INVITATION_DETAILS.thankYou.rsvpLabel}
          </p>
          <p className="font-serif-royal text-3xl sm:text-4xl font-bold text-gold-foil tracking-wider">
            {INVITATION_DETAILS.thankYou.familyLine}
          </p>
          <p className="font-serif-royal text-lg sm:text-xl italic text-[#EBD08A]/90">
            {INVITATION_DETAILS.thankYou.subLine}
          </p>
        </motion.div>

        <div className="mt-12 pt-8 border-t border-[#C89B3C]/20 flex flex-col items-center gap-4">
          <p className="font-script text-3xl text-[#EBD08A]/90">
            Kanishka &amp; Rachit · 11 December 2026
          </p>
          <button
            type="button"
            onClick={onReplayEnvelope}
            className="min-h-[44px] px-5 py-2 rounded-full border border-[#C89B3C]/40 text-xs uppercase tracking-[0.2em] text-[#EBD08A]/85 hover:bg-[#3B0B17] hover:border-[#EBD08A] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay Envelope
          </button>
        </div>
      </div>
    </footer>
  );
}
