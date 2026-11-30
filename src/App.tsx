import {useState, useCallback, useEffect} from 'react';
import {AnimatePresence, motion, MotionConfig} from 'motion/react';
import {weddingAudio} from './utils/weddingAudio';
import {FloatingPetals} from './components/FloatingPetals';
import {EnvelopeIntro} from './components/EnvelopeIntro';
import {TopNavBar} from './components/TopNavBar';
import {GaneshBlessingSection} from './components/GaneshBlessingSection';
import {MainInvitationSection} from './components/MainInvitationSection';
import {ScratchToRevealSection} from './components/ScratchToRevealSection';
import {CountdownSection} from './components/CountdownSection';
import {TimelineSection} from './components/TimelineSection';
import {VenueSection} from './components/VenueSection';
import {FamilySection} from './components/FamilySection';
import {RsvpSection} from './components/RsvpSection';
import {ThankYouSection} from './components/ThankYouSection';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleStartMusic = useCallback(() => {
    if (!isMuted) {
      weddingAudio.start();
    }
  }, [isMuted]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next && !weddingAudio.getPlaying()) {
        weddingAudio.start();
      }
      weddingAudio.setMuted(next);
      return next;
    });
  }, []);

  const handleOpenComplete = useCallback(() => {
    setIsEnvelopeOpen(true);
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    setIsEnvelopeOpen(false);
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  useEffect(() => {
    return () => {
      weddingAudio.stop();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-velvet-radial text-[#FAF4EA] relative overflow-x-hidden">
        <FloatingPetals count={isEnvelopeOpen ? 16 : 12} includeGoldDust />

        <AnimatePresence mode="wait">
          {!isEnvelopeOpen ? (
            <EnvelopeIntro
              key="envelope-intro"
              onOpenComplete={handleOpenComplete}
              onStartMusic={handleStartMusic}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />
          ) : (
            <motion.div
              key="invitation-experience"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
              className="relative"
            >
              <TopNavBar isMuted={isMuted} onToggleMute={handleToggleMute} />

              <main>
                <GaneshBlessingSection />
                <MainInvitationSection />
                <ScratchToRevealSection />
                <CountdownSection />
                <TimelineSection />
                <VenueSection />
                <FamilySection />
                <RsvpSection />
              </main>

              <ThankYouSection onReplayEnvelope={handleReplayEnvelope} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
