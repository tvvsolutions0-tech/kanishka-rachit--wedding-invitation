import {motion} from 'motion/react';
import {INVITATION_DETAILS} from '../data/weddingData';
import {OrnamentalDivider} from './OrnamentalDivider';

export function FamilySection() {
  return (
    <section
      id="family"
      className="relative py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative z-20">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.75}}
          className="text-center mb-12"
        >
          <p className="font-sans-clean text-xs uppercase tracking-[0.28em] text-[#EBD08A]/85">
            With Warmest Blessings
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-foil mt-2">
            Our Families
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Bride's Family */}
          <motion.div
            initial={{opacity: 0, x: -16}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.75}}
            className="rounded-3xl border border-[#C89B3C]/45 bg-gradient-to-b from-[#450D1C]/85 to-[#29060F]/95 p-7 sm:p-9 text-center shadow-[0_18px_42px_rgba(0,0,0,0.4)]"
          >
            <p className="font-sans-clean text-xs uppercase tracking-[0.24em] text-[#D9A79C]">
              Bride&apos;s Family
            </p>
            <h3 className="font-script text-3xl sm:text-4xl text-gold-foil mt-2">
              {INVITATION_DETAILS.bride.familyName}
            </h3>
            <p className="font-sans-clean text-xs text-[#EBD08A]/75 mt-1">
              {INVITATION_DETAILS.bride.familyOrigin}
            </p>

            <div className="w-16 h-[1px] bg-[#C89B3C]/50 mx-auto my-5" />

            <div className="space-y-3">
              <div>
                <p className="font-sans-clean text-[11px] uppercase tracking-[0.2em] text-[#EBD08A]/70">
                  Parents of the Bride
                </p>
                <p className="font-serif-royal text-xl sm:text-2xl font-semibold text-[#FAF4EA] mt-1">
                  {INVITATION_DETAILS.bride.parents}
                </p>
              </div>
              <div className="pt-2">
                <p className="font-serif-royal text-sm sm:text-base text-[#EBD08A]/85">
                  {INVITATION_DETAILS.bride.grandparentsLine}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Groom's Family */}
          <motion.div
            initial={{opacity: 0, x: 16}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.75}}
            className="rounded-3xl border border-[#C89B3C]/45 bg-gradient-to-b from-[#450D1C]/85 to-[#29060F]/95 p-7 sm:p-9 text-center shadow-[0_18px_42px_rgba(0,0,0,0.4)]"
          >
            <p className="font-sans-clean text-xs uppercase tracking-[0.24em] text-[#D9A79C]">
              Groom&apos;s Family
            </p>
            <h3 className="font-script text-3xl sm:text-4xl text-gold-foil mt-2">
              {INVITATION_DETAILS.groom.familyName}
            </h3>
            <p className="font-sans-clean text-xs text-[#EBD08A]/75 mt-1">
              Blessing the Union
            </p>

            <div className="w-16 h-[1px] bg-[#C89B3C]/50 mx-auto my-5" />

            <div className="space-y-3">
              <div>
                <p className="font-sans-clean text-[11px] uppercase tracking-[0.2em] text-[#EBD08A]/70">
                  Parents of the Groom
                </p>
                <p className="font-serif-royal text-xl sm:text-2xl font-semibold text-[#FAF4EA] mt-1">
                  {INVITATION_DETAILS.groom.parents}
                </p>
              </div>
              <div className="pt-2">
                <p className="font-serif-royal text-sm sm:text-base text-[#EBD08A]/85">
                  {INVITATION_DETAILS.groom.grandparentsLine}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <OrnamentalDivider variant="floral" className="mt-14" />
      </div>
    </section>
  );
}
