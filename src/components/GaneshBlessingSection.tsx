import {motion} from 'motion/react';
import {INVITATION_DETAILS, WEDDING_ASSETS} from '../data/weddingData';
import {ImageWithFallback} from './ImageWithFallback';
import {OrnamentalDivider} from './OrnamentalDivider';

export function GaneshBlessingSection() {
  return (
    <section
      id="blessing"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center relative z-20">
        {/* Sacred Ganesha Medallion with Rotating Mandala Aura */}
        <motion.div
          initial={{opacity: 0, scale: 0.88}}
          whileInView={{opacity: 1, scale: 1}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
          className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto mb-8 flex items-center justify-center"
        >
          {/* Rotating Sacred Halo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="absolute inset-0 w-full h-full text-[#C89B3C]/50 animate-slow-spin"
          >
            <circle
              cx="110"
              cy="110"
              r="105"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
            <circle
              cx="110"
              cy="110"
              r="96"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
            />
          </svg>

          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[#C89B3C]/80 shadow-[0_0_45px_rgba(200,155,60,0.28)] bg-[#3B0B17]">
            <ImageWithFallback
              src={WEDDING_ASSETS.ganeshaEmblem}
              alt="Sacred Golden Lord Ganesha Emblem"
              fallbackTitle="Om Shree Ganeshay Namah"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.7, delay: 0.1}}
          className="font-serif-royal text-sm sm:text-base uppercase tracking-[0.26em] text-[#EBD08A]"
        >
          {INVITATION_DETAILS.ganeshTitle}
        </motion.p>

        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.8, delay: 0.2}}
          className="mt-5 space-y-2"
        >
          <p className="font-devanagari text-lg sm:text-2xl text-[#FAF4EA] leading-relaxed">
            {INVITATION_DETAILS.ganeshShlokaLine1}
          </p>
          <p className="font-devanagari text-lg sm:text-2xl text-[#FAF4EA] leading-relaxed">
            {INVITATION_DETAILS.ganeshShlokaLine2}
          </p>
        </motion.div>

        <OrnamentalDivider variant="lotus" className="mt-10" />
      </div>
    </section>
  );
}
