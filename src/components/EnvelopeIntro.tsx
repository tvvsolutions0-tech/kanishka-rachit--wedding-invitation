import {useState, useCallback} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {Volume2, VolumeX} from 'lucide-react';
import {INVITATION_DETAILS} from '../data/weddingData';

interface EnvelopeIntroProps {
  onOpenComplete: () => void;
  onStartMusic: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

type OpenStage = 'idle' | 'seal-breaking' | 'flap-opening' | 'card-emerging' | 'transitioning';

export function EnvelopeIntro({
  onOpenComplete,
  onStartMusic,
  isMuted,
  onToggleMute,
}: EnvelopeIntroProps) {
  const [stage, setStage] = useState<OpenStage>('idle');

  const handleReveal = useCallback(() => {
    if (stage !== 'idle') return;
    onStartMusic();
    setStage('seal-breaking');

    window.setTimeout(() => setStage('flap-opening'), 480);
    window.setTimeout(() => setStage('card-emerging'), 1120);
    window.setTimeout(() => setStage('transitioning'), 2050);
    window.setTimeout(() => onOpenComplete(), 2550);
  }, [stage, onStartMusic, onOpenComplete]);

  const isSealBroken = stage !== 'idle';
  const isFlapOpen =
    stage === 'flap-opening' || stage === 'card-emerging' || stage === 'transitioning';
  const isCardRising = stage === 'card-emerging' || stage === 'transitioning';

  return (
    <motion.div
      initial={{opacity: 1}}
      animate={{opacity: stage === 'transitioning' ? 0 : 1, scale: stage === 'transitioning' ? 1.04 : 1}}
      transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden bg-velvet-radial"
    >
      {/* Subtle Ambient Candlelight Halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[min(86vw,540px)] h-[min(86vw,540px)] rounded-full bg-[#C89B3C]/10 blur-[90px]" />
      </div>

      {/* Top Music Mute/Unmute Toggle */}
      <div className="fixed top-4 right-4 z-40">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
          className="min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-full border border-[#C89B3C]/45 bg-[#2B0810]/85 backdrop-blur-md text-[#EBD08A] hover:border-[#EBD08A] hover:bg-[#3B0B17] transition-colors flex items-center gap-2 text-xs font-medium tracking-wide cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD08A]"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span className="hidden sm:inline">{isMuted ? 'Sound Off' : 'Sound On'}</span>
        </button>
      </div>

      {/* Top Monogram Header */}
      <motion.div
        initial={{opacity: 0, y: -12}}
        animate={{opacity: stage === 'idle' ? 1 : 0.35, y: 0}}
        transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
        className="relative z-20 text-center mb-6 sm:mb-8"
      >
        <p className="font-serif-royal text-xs sm:text-sm uppercase tracking-[0.28em] text-[#EBD08A]/85">
          Royal Wedding Invitation
        </p>
        <p className="font-script text-3xl sm:text-4xl text-gold-foil mt-1">
          Kanishka &amp; Rachit
        </p>
      </motion.div>

      {/* Interactive 3D Envelope Assembly */}
      <div className="relative z-20 w-full max-w-[430px] sm:max-w-[500px] aspect-[4/3] select-none">
        <motion.div
          animate={
            stage === 'idle'
              ? {y: [0, -6, 0]}
              : {y: 0}
          }
          transition={
            stage === 'idle'
              ? {duration: 4.4, repeat: Infinity, ease: 'easeInOut'}
              : {duration: 0.3}
          }
          className="relative w-full h-full"
          style={{perspective: 1400}}
        >
          {/* Envelope Back Interior */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#2A0710] to-[#3E0D19] border border-[#C89B3C]/50 shadow-[0_30px_70px_rgba(0,0,0,0.65)] overflow-visible">
            {/* Emerging Ivory-Gold Invitation Card */}
            <motion.div
              initial={{y: '6%', scale: 0.94, opacity: 0.92}}
              animate={{
                y: isCardRising ? '-36%' : isFlapOpen ? '-8%' : '6%',
                scale: isCardRising ? 1.02 : 0.94,
                opacity: isFlapOpen ? 1 : 0,
              }}
              transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
              className="absolute inset-x-4 sm:inset-x-6 top-3 bottom-3 rounded-lg parchment-surface border-2 border-[#C89B3C] shadow-[0_18px_45px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center px-5 py-6 text-center z-10 pointer-events-none"
            >
              <div className="w-full h-full border border-[#C89B3C]/45 rounded-md flex flex-col items-center justify-center px-4 py-3">
                <span className="font-serif-royal text-[11px] uppercase tracking-[0.26em] text-[#7D1D32]">
                  {INVITATION_DETAILS.ganeshTitle}
                </span>
                <p className="font-script text-3xl sm:text-4xl text-[#5D0F21] mt-2 leading-none">
                  Kanishka &amp; Rachit
                </p>
                <div className="w-16 h-[1px] bg-[#C89B3C] my-3" />
                <p className="font-serif-royal text-sm sm:text-base font-semibold tracking-wider text-[#3A0C16]">
                  {INVITATION_DETAILS.weddingDateDisplay}
                </p>
                <p className="font-sans-clean text-[11px] text-[#6B2B39] mt-1 tracking-wide">
                  Jaipur, Rajasthan
                </p>
              </div>
            </motion.div>

            {/* Left & Right Envelope Side Flaps (Front Pocket) */}
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full rounded-xl z-20 pointer-events-none"
            >
              <defs>
                <linearGradient id="pocketLeft" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#5C1327" />
                  <stop offset="100%" stopColor="#3B0B17" />
                </linearGradient>
                <linearGradient id="pocketRight" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#551123" />
                  <stop offset="100%" stopColor="#370A16" />
                </linearGradient>
                <linearGradient id="pocketBottom" x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#65162B" />
                  <stop offset="100%" stopColor="#3D0B18" />
                </linearGradient>
              </defs>
              {/* Left triangle */}
              <polygon points="0,0 205,155 0,300" fill="url(#pocketLeft)" />
              {/* Right triangle */}
              <polygon points="400,0 195,155 400,300" fill="url(#pocketRight)" />
              {/* Bottom triangle */}
              <polygon
                points="0,300 200,132 400,300"
                fill="url(#pocketBottom)"
                stroke="#C89B3C"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              {/* Gold ornamental corner trim */}
              <rect
                x="8"
                y="8"
                width="384"
                height="284"
                rx="8"
                fill="none"
                stroke="#EBD08A"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
            </svg>

            {/* Top Envelope Flap (3D Hinged) */}
            <motion.div
              initial={false}
              animate={{
                rotateX: isFlapOpen ? -176 : 0,
              }}
              transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: isFlapOpen ? 5 : 30,
              }}
              className="absolute inset-x-0 top-0 h-[58%] pointer-events-none"
            >
              <svg
                viewBox="0 0 400 175"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
              >
                <defs>
                  <linearGradient id="topFlapGrad" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#6C172E" />
                    <stop offset="100%" stopColor="#460D1D" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,10 Q0,0 10,0 L390,0 Q400,0 400,10 L206,164 Q200,170 194,164 Z"
                  fill="url(#topFlapGrad)"
                  stroke="#C89B3C"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <path
                  d="M18,12 L382,12 L200,152 Z"
                  fill="none"
                  stroke="#EBD08A"
                  strokeOpacity="0.35"
                  strokeWidth="0.9"
                />
              </svg>
            </motion.div>

            {/* Interactive Wax Seal + Tap to Reveal Button */}
            <AnimatePresence>
              {!isSealBroken && (
                <motion.button
                  type="button"
                  onClick={handleReveal}
                  aria-label="Tap to reveal Kanishka and Rachit wedding invitation"
                  initial={{scale: 0.92, opacity: 0}}
                  animate={{scale: 1, opacity: 1}}
                  exit={{
                    scale: 1.35,
                    rotate: 22,
                    opacity: 0,
                    filter: 'blur(4px)',
                  }}
                  transition={{duration: 0.48, ease: [0.16, 1, 0.3, 1]}}
                  whileHover={{scale: 1.05}}
                  whileTap={{scale: 0.96}}
                  className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD08A]"
                >
                  {/* Outer Rotating Circular Text Ring */}
                  <svg
                    viewBox="0 0 160 160"
                    className="absolute inset-0 w-full h-full animate-slow-spin pointer-events-none"
                  >
                    <defs>
                      <path
                        id="sealTextCircle"
                        d="M 80, 80 m -62, 0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"
                      />
                    </defs>
                    <circle
                      cx="80"
                      cy="80"
                      r="74"
                      fill="none"
                      stroke="#EBD08A"
                      strokeOpacity="0.3"
                      strokeWidth="0.8"
                      strokeDasharray="3 4"
                    />
                    <text
                      fill="#F3DC96"
                      fontSize="10.2"
                      fontWeight="600"
                      letterSpacing="3.3"
                      className="font-sans-clean uppercase"
                    >
                      <textPath href="#sealTextCircle" startOffset="0%">
                        TAP TO REVEAL • TAP TO REVEAL •
                      </textPath>
                    </text>
                  </svg>

                  {/* Gold Wax Seal Body */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gold-foil shadow-[0_8px_24px_rgba(0,0,0,0.6),inset_0_2px_6px_rgba(255,248,220,0.65),inset_0_-4px_8px_rgba(120,78,14,0.65)] flex items-center justify-center border-2 border-[#FFF1C2]/65">
                    <div className="w-[78%] h-[78%] rounded-full border border-[#6E470D]/45 bg-gradient-to-br from-[#EBD08A] via-[#C89B3C] to-[#9A6F1D] flex flex-col items-center justify-center shadow-inner">
                      <span className="font-serif-royal font-bold text-lg sm:text-xl tracking-wider text-[#3B0B17] leading-none">
                        K &amp; R
                      </span>
                      <span className="font-sans-clean text-[8px] uppercase tracking-[0.22em] text-[#3B0B17]/85 mt-1 font-semibold">
                        11 · 12 · 26
                      </span>
                    </div>
                  </div>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Wax Seal Golden Shimmer Burst */}
            {stage === 'seal-breaking' && (
              <motion.div
                initial={{scale: 0.4, opacity: 0.9}}
                animate={{scale: 2.1, opacity: 0}}
                transition={{duration: 0.65, ease: 'easeOut'}}
                className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 w-28 h-28 rounded-full border-2 border-[#F7E2A4]"
              />
            )}
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Instruction */}
      <motion.div
        initial={{opacity: 0, y: 10}}
        animate={{opacity: stage === 'idle' ? 1 : 0, y: 0}}
        transition={{delay: 0.35, duration: 0.7}}
        className="relative z-20 mt-8 sm:mt-10 text-center space-y-2"
      >
        <button
          type="button"
          onClick={handleReveal}
          className="px-6 py-2.5 min-h-[44px] rounded-full border border-[#C89B3C]/50 bg-[#3B0B17]/70 hover:bg-[#561224] text-[#F3DC96] text-xs uppercase tracking-[0.24em] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD08A]"
        >
          Tap Seal to Open Invitation
        </button>
        <p className="text-[11px] text-[#EBD08A]/65 tracking-wider">
          Friday, 11 December 2026 · Jaipur
        </p>
      </motion.div>
    </motion.div>
  );
}
