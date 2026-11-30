import {useMemo} from 'react';

interface FloatingPetalsProps {
  count?: number;
  includeGoldDust?: boolean;
  className?: string;
}

export function FloatingPetals({
  count = 14,
  includeGoldDust = true,
  className = '',
}: FloatingPetalsProps) {
  const petals = useMemo(
    () =>
      Array.from({length: count}, (_, i) => {
        const left = ((i * 37 + 11) % 94) + 3;
        const duration = 11 + ((i * 5) % 9);
        const delay = -((i * 1.9) % 14);
        const size = 12 + ((i * 3) % 10);
        const drift = (i % 2 === 0 ? 1 : -1) * (24 + ((i * 7) % 36));
        const rot = (i % 2 === 0 ? 1 : -1) * (180 + ((i * 29) % 180));
        const tone = i % 3 === 0 ? '#9E1D39' : i % 3 === 1 ? '#C73552' : '#D9A79C';
        return {id: i, left, duration, delay, size, drift, rot, tone};
      }),
    [count],
  );

  const dustParticles = useMemo(
    () =>
      Array.from({length: includeGoldDust ? 18 : 0}, (_, i) => ({
        id: i,
        left: ((i * 43 + 7) % 96) + 2,
        top: ((i * 29 + 13) % 90) + 5,
        size: 2 + (i % 3),
        duration: 4 + (i % 4),
        delay: -(i * 0.8),
      })),
    [includeGoldDust],
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden z-10 ${className}`}
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal-float absolute top-0 block"
          style={
            {
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              height: `${petal.size * 1.25}px`,
              '--petal-duration': `${petal.duration}s`,
              '--petal-delay': `${petal.delay}s`,
              '--petal-drift': `${petal.drift}px`,
              '--petal-rot': `${petal.rot}deg`,
            } as React.CSSProperties
          }
        >
          <svg
            viewBox="0 0 24 30"
            className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]"
            fill="none"
          >
            <path
              d="M12 1C6.5 5.8 2 11.8 2.5 18.4C3 24.4 7.3 28.5 12 28.5C16.7 28.5 21 24.4 21.5 18.4C22 11.8 17.5 5.8 12 1Z"
              fill={petal.tone}
              fillOpacity="0.82"
            />
            <path
              d="M12 4C9.4 9 8.5 14.5 10.5 22"
              stroke="#EBD08A"
              strokeOpacity="0.28"
              strokeWidth="0.7"
            />
          </svg>
        </span>
      ))}

      {dustParticles.map((dust) => (
        <span
          key={`dust-${dust.id}`}
          className="gold-dust absolute rounded-full bg-[#EBD08A]"
          style={
            {
              left: `${dust.left}%`,
              top: `${dust.top}%`,
              width: `${dust.size}px`,
              height: `${dust.size}px`,
              boxShadow: '0 0 8px rgba(235, 208, 138, 0.7)',
              '--dust-duration': `${dust.duration}s`,
              '--dust-delay': `${dust.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
