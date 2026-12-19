
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';

import { INVITATION_ASSETS } from './data/eventDetails';

import {
  CelebrationBurst,
  FloatingRosePetals,
  GoldenParticles,
} from './components/AmbientEffects';

import { AudioControl } from './components/AudioControl';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { HeroInvitation } from './components/HeroInvitation';
import { JourneySection } from './components/JourneySection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { RsvpSection } from './components/RsvpSection';

export default function App() {
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [burstActive, setBurstActive] = useState(false);

  // Original background music
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeIntervalRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  // Lock background scroll while envelope is closed
  useEffect(() => {
    if (showEnvelope) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [showEnvelope]);

  // Clean up audio fade and playback
  useEffect(() => {
    return () => {
      if (fadeIntervalRef.current !== null) {
        window.clearInterval(fadeIntervalRef.current);
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const triggerBurst = useCallback(() => {
    setBurstActive(false);

    window.requestAnimationFrame(() => {
      setBurstActive(true);

      window.setTimeout(() => {
        setBurstActive(false);
      }, 2100);
    });
  }, []);

  // Start original song when invitation opens
  const handleOpenStart = useCallback(async () => {
    const audio = audioRef.current;

    if (audio) {
      try {
        if (fadeIntervalRef.current !== null) {
          window.clearInterval(fadeIntervalRef.current);
        }

        audio.volume = 0;

        await audio.play();

        setMusicPlaying(true);

        fadeIntervalRef.current = window.setInterval(() => {
          if (!audioRef.current) {
            if (fadeIntervalRef.current !== null) {
              window.clearInterval(fadeIntervalRef.current);
              fadeIntervalRef.current = null;
            }
            return;
          }

          audioRef.current.volume = Math.min(
            0.7,
            audioRef.current.volume + 0.05
          );

          if (audioRef.current.volume >= 0.7) {
            if (fadeIntervalRef.current !== null) {
              window.clearInterval(fadeIntervalRef.current);
              fadeIntervalRef.current = null;
            }
          }
        }, 150);

      } catch (error) {
        console.error('Music playback error:', error);
        setMusicPlaying(false);
      }
    }

    window.setTimeout(() => triggerBurst(), 750);
  }, [triggerBurst]);

  const handleRevealComplete = useCallback(() => {
    setShowEnvelope(false);
    setRevealed(true);

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }, []);

  // Music ON/OFF control
  const handleToggleMusic = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (musicPlaying) {
      audio.pause();

      if (fadeIntervalRef.current !== null) {
        window.clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }

      setMusicPlaying(false);

    } else {
      try {
        await audio.play();
        setMusicPlaying(true);
      } catch (error) {
        console.error('Music playback error:', error);
        setMusicPlaying(false);
      }
    }
  }, [musicPlaying]);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    setRevealed(false);
    setShowEnvelope(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ivory text-ink selection:bg-gold/25 selection:text-burgundy">

        {/* YOUR ORIGINAL ANNIVERSARY SONG */}
        <audio
          ref={audioRef}
          src="/o_sanam.mp3"
          loop
          preload="auto"
        />

        {/* Global ivory paper and gold background */}
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={INVITATION_ASSETS.ivoryTexture}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.24] opacity-70"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(255,250,240,0.4) 0%, rgba(247,238,223,0.62) 55%, rgba(239,227,207,0.72) 100%)',
            }}
          />
        </div>

        {/* Reading progress bar */}
        {!showEnvelope && (
          <motion.div
            className="fixed top-0 left-0 right-0 h-[2px] z-40 origin-left bg-gradient-to-r from-gold-dark via-gold-light to-rosegold"
            style={{ scaleX: smoothProgress }}
            aria-hidden="true"
          />
        )}

        {/* Music ON/OFF button */}
        <AudioControl
          isPlaying={musicPlaying}
          onToggle={handleToggleMusic}
        />

        {/* Floating rose petals and golden particles */}
        {!showEnvelope && (
          <>
            <FloatingRosePetals count={10} />

            <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
              <GoldenParticles count={16} />
            </div>
          </>
        )}

        {/* Celebration animation */}
        <CelebrationBurst active={burstActive} />

        {/* Main invitation sections */}
        <main
          className={`relative z-10 ${
            showEnvelope ? 'pointer-events-none select-none' : ''
          }`}
          aria-hidden={showEnvelope}
        >
          <HeroInvitation revealed={revealed} />

          <JourneySection />

          <EventDetailsSection />

          <RsvpSection
            onCelebrate={triggerBurst}
            onReplayEnvelope={handleReplayEnvelope}
          />
        </main>

        {/* Cinematic opening envelope */}
        <AnimatePresence>
          {showEnvelope && (
            <OpeningEnvelope
              key="royal-envelope"
              onOpenStart={handleOpenStart}
              onRevealComplete={handleRevealComplete}
            />
          )}
        </AnimatePresence>

      </div>
    </MotionConfig>
  );
}
