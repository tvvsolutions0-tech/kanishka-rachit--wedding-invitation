import { motion } from 'framer-motion';

export function GoldLotusDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-[260px] mx-auto ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gold/70 to-gold" />
      <svg
        width="36"
        height="20"
        viewBox="0 0 36 20"
        fill="none"
        className="text-gold shrink-0"
      >
        <path
          d="M18 2C16.2 6.2 14.5 9.8 18 16C21.5 9.8 19.8 6.2 18 2Z"
          fill="currentColor"
          fillOpacity="0.25"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M18 16C13.5 14.6 10.2 11.4 9.5 7.4C13 8.2 15.6 10.8 18 16Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="0.95"
        />
        <path
          d="M18 16C22.5 14.6 25.8 11.4 26.5 7.4C23 8.2 20.4 10.8 18 16Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="0.95"
        />
        <circle cx="5" cy="10" r="1.4" fill="currentColor" />
        <circle cx="31" cy="10" r="1.4" fill="currentColor" />
        <circle cx="18" cy="18" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-gold/70 to-gold" />
    </div>
  );
}

export function MughalArchCrown({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 42"
      fill="none"
      className={`w-full max-w-[300px] mx-auto text-gold ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 38 C55 38 78 30 112 22 C134 17 150 11 160 3 C170 11 186 17 208 22 C242 30 265 38 312 38"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.75"
      />
      <path
        d="M42 38 C76 38 100 32 126 26 C142 22 153 16 160 11 C167 16 178 22 194 26 C220 32 244 38 278 38"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.48"
      />
      <circle cx="160" cy="3.5" r="2.2" fill="currentColor" />
      <circle cx="144" cy="18" r="1.2" fill="currentColor" fillOpacity="0.75" />
      <circle cx="176" cy="18" r="1.2" fill="currentColor" fillOpacity="0.75" />
      <path
        d="M155 24 L160 20 L165 24 L160 29 Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <line
        x1="0"
        y1="38"
        x2="320"
        y2="38"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

export function AnimatedLocationPin({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center w-14 h-14 mx-auto ${className}`}
      aria-hidden="true"
    >
      <motion.span
        className="absolute inset-1 rounded-full border border-gold/60"
        animate={{ scale: [0.85, 1.42], opacity: [0.7, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.span
        className="absolute inset-2.5 rounded-full bg-gold/15"
        animate={{ scale: [0.95, 1.25], opacity: [0.6, 0.1] }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: 'easeOut',
          delay: 0.45,
        }}
      />
      <motion.svg
        width="30"
        height="36"
        viewBox="0 0 30 36"
        fill="none"
        className="relative z-10 text-burgundy drop-shadow-sm"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M15 2C8.37 2 3 7.37 3 14C3 22.85 15 33.5 15 33.5C15 33.5 27 22.85 27 14C27 7.37 21.63 2 15 2Z"
          fill="currentColor"
          stroke="#C69F54"
          strokeWidth="1.6"
        />
        <circle cx="15" cy="14" r="5" fill="#FAF5EC" stroke="#C69F54" strokeWidth="1.2" />
        <circle cx="15" cy="14" r="2" fill="#C69F54" />
      </motion.svg>
    </div>
  );
}
