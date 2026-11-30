import {motion} from 'motion/react';
import {INVITATION_DETAILS, WEDDING_ASSETS} from '../data/weddingData';
import {ImageWithFallback} from './ImageWithFallback';
import {OrnamentalDivider} from './OrnamentalDivider';

export function MainInvitationSection() {
  return (
    <section
      id="invitation"
      className="relative py-10 sm:py-16 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative z-20">
        {/* Royal Arch Framed Card */}
        <motion.div
          initial={{opacity: 0, y: 28}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
          className="relative rounded-3xl overflow-hidden border border-[#C89B3C]/55 bg-gradient-to-b from-[#3E0C19]/95 via-[#2E0711]/98 to-[#24060D] shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
        >
          {/* Subtle Arch Texture Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.14]">
            <ImageWithFallback
              src={WEDDING_ASSETS.royalArchFrame}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floral Rose Garland Crown */}
          <div className="relative w-full h-28 sm:h-36 overflow-hidden border-b border-[#C89B3C]/25">
            <ImageWithFallback
              src={WEDDING_ASSETS.floralRoseGarland}
              alt="Crimson roses and antique gold floral garland"
              fallbackTitle="Royal Floral Garland"
              className="w-full h-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2E0711]/25 to-[#3A0B17]" />
          </div>

          {/* Inner Filigree Double Frame */}
          <div className="relative p-6 sm:p-12 md:p-14">
            <div className="border border-[#C89B3C]/35 rounded-2xl px-5 py-10 sm:px-10 sm:py-14 text-center relative">
              {/* Animated Corner Roses */}
              <motion.svg
                aria-hidden="true"
                animate={{rotate: [0, 3, 0]}}
                transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
                className="w-9 h-9 text-[#EBD08A]/70 absolute top-3 left-3"
                viewBox="0 0 36 36"
                fill="none"
              >
                <path d="M4 22V6H20" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="9" cy="11" r="2.2" fill="#D9A79C" />
              </motion.svg>
              <motion.svg
                aria-hidden="true"
                animate={{rotate: [0, -3, 0]}}
                transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
                className="w-9 h-9 text-[#EBD08A]/70 absolute top-3 right-3"
                viewBox="0 0 36 36"
                fill="none"
              >
                <path d="M32 22V6H16" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="27" cy="11" r="2.2" fill="#D9A79C" />
              </motion.svg>
              <svg
                aria-hidden="true"
                className="w-9 h-9 text-[#EBD08A]/70 absolute bottom-3 left-3"
                viewBox="0 0 36 36"
                fill="none"
              >
                <path d="M4 14V30H20" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <svg
                aria-hidden="true"
                className="w-9 h-9 text-[#EBD08A]/70 absolute bottom-3 right-3"
                viewBox="0 0 36 36"
                fill="none"
              >
                <path d="M32 14V30H16" stroke="currentColor" strokeWidth="1.3" />
              </svg>

              {/* Parents Invitation Lead */}
              <motion.p
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.7}}
                className="font-serif-royal text-xl sm:text-2xl md:text-3xl font-semibold text-[#F6E3AC] tracking-wide"
              >
                {INVITATION_DETAILS.hostsLine}
              </motion.p>

              <motion.p
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.7, delay: 0.1}}
                className="font-serif-royal italic text-base sm:text-xl text-[#FAF4EA]/85 max-w-xl mx-auto mt-3 leading-relaxed"
              >
                {INVITATION_DETAILS.requestLine}
              </motion.p>

              <OrnamentalDivider variant="floral" className="my-8" />

              {/* Bride Highlight */}
              <motion.div
                initial={{opacity: 0, scale: 0.95}}
                whileInView={{opacity: 1, scale: 1}}
                viewport={{once: true}}
                transition={{duration: 0.85, delay: 0.15}}
                className="space-y-3"
              >
                <h1 className="font-serif-royal text-4xl sm:text-5xl md:text-6xl font-bold tracking-[0.06em] text-gold-foil leading-tight">
                  {INVITATION_DETAILS.bride.displayName}
                </h1>
                <p className="font-serif-royal text-sm sm:text-base text-[#EBD08A]/85 tracking-wide max-w-md mx-auto">
                  {INVITATION_DETAILS.bride.grandparentsLine}
                </p>
              </motion.div>

              {/* WITH Medallion */}
              <motion.div
                initial={{opacity: 0}}
                whileInView={{opacity: 1}}
                viewport={{once: true}}
                transition={{duration: 0.7, delay: 0.2}}
                className="my-8 flex items-center justify-center gap-4"
              >
                <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#C89B3C]" />
                <span className="font-script text-3xl sm:text-4xl text-[#D9A79C] px-2">
                  with
                </span>
                <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#C89B3C]" />
              </motion.div>

              {/* Groom Highlight */}
              <motion.div
                initial={{opacity: 0, scale: 0.95}}
                whileInView={{opacity: 1, scale: 1}}
                viewport={{once: true}}
                transition={{duration: 0.85, delay: 0.25}}
                className="space-y-2.5"
              >
                <h2 className="font-serif-royal text-4xl sm:text-5xl md:text-6xl font-bold tracking-[0.08em] text-gold-foil leading-tight">
                  {INVITATION_DETAILS.groom.displayName}
                </h2>
                <p className="font-serif-royal text-sm sm:text-base text-[#EBD08A]/85 tracking-wide max-w-md mx-auto">
                  {INVITATION_DETAILS.groom.grandparentsLine}
                </p>
                <p className="font-serif-royal text-base sm:text-lg text-[#FAF4EA]/90 font-medium tracking-wide">
                  {INVITATION_DETAILS.groom.parentsLine}
                </p>
              </motion.div>

              <OrnamentalDivider variant="crest" className="my-8" />

              {/* Auspicious Wedding Date */}
              <motion.div
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.75, delay: 0.3}}
                className="inline-block px-6 py-3 rounded-full border border-[#C89B3C]/55 bg-[#24060D]/80"
              >
                <p className="font-serif-royal text-xl sm:text-2xl font-semibold tracking-[0.08em] text-[#F7E2A4]">
                  {INVITATION_DETAILS.weddingDateDisplay}
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
