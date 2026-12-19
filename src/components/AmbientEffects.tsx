import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  floatX: string;
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: string;
  rotation: number;
  tint: string;
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function GoldenParticles({
  count = 20,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  const particles = useMemo<ParticleSpec[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.round(seededRand(i + 1) * 96 + 2)}%`,
      top: `${Math.round(seededRand(i + 41) * 94 + 3)}%`,
      size: 2.5 + seededRand(i + 81) * 4,
      duration: 4.5 + seededRand(i + 121) * 5,
      delay: seededRand(i + 161) * 5,
      floatX: `${Math.round((seededRand(i + 201) - 0.5) * 28)}px`,
    }));
  }, [count]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background:
                'radial-gradient(circle, #FFF3CC 0%, #D4AE5F 58%, rgba(212,174,95,0) 100%)',
              '--float-x': p.floatX,
              animation: `goldFloat ${p.duration}s ease-in-out ${p.delay}s infinite`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function FloatingRosePetals({
  count = 11,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  const petals = useMemo<PetalSpec[]>(() => {
    const palette = [
      'linear-gradient(135deg, #ecc9c4 0%, #d69d98 100%)',
      'linear-gradient(135deg, #e5b7b1 0%, #b56c75 100%)',
      'linear-gradient(135deg, #f3dcd8 0%, #d8a9a1 100%)',
      'linear-gradient(135deg, #f1dfba 0%, #c8a252 100%)',
    ];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.round(seededRand(i + 15) * 94 + 3)}%`,
      size: 11 + Math.round(seededRand(i + 55) * 9),
      duration: 11 + seededRand(i + 95) * 9,
      delay: seededRand(i + 135) * 10,
      driftX: `${Math.round((seededRand(i + 175) - 0.5) * 120)}px`,
      rotation: Math.round(seededRand(i + 215) * 360),
      tint: palette[i % palette.length],
    }));
  }, [count]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-20 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute -top-6 opacity-0"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.3)}px`,
              borderRadius: '65% 35% 60% 40% / 55% 45% 55% 45%',
              background: petal.tint,
              boxShadow: 'inset 0 -2px 4px rgba(107,26,46,0.12)',
              '--drift-x': petal.driftX,
              animation: `petalDrift ${petal.duration}s linear ${petal.delay}s infinite`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function CelebrationBurst({ active }: { active: boolean }) {
  const burstPieces = useMemo(() => {
    const colors = ['#E5C982', '#C69F54', '#DDA7A0', '#7D223A', '#F7E7BE'];
    return Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (seededRand(i) - 0.5) * 0.25;
      const distance = 90 + seededRand(i + 30) * 190;
      return {
        id: i,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance - 35,
        rot: Math.round(seededRand(i + 60) * 520 - 260),
        size: 6 + Math.round(seededRand(i + 90) * 8),
        color: colors[i % colors.length],
        isPetal: i % 2 === 0,
      };
    });
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <div
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          {burstPieces.map((piece) => (
            <motion.span
              key={piece.id}
              initial={{ x: 0, y: 20, scale: 0, opacity: 1, rotate: 0 }}
              animate={{
                x: piece.tx,
                y: piece.ty,
                scale: [0.6, 1.15, 0.9],
                opacity: [1, 0.95, 0],
                rotate: piece.rot,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.85, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'absolute',
                width: `${piece.size}px`,
                height: `${piece.isPetal ? piece.size * 1.45 : piece.size}px`,
                background: piece.color,
                borderRadius: piece.isPetal
                  ? '65% 35% 60% 40% / 55% 45% 55% 45%'
                  : '50%',
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
