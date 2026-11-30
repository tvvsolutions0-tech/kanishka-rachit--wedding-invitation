import {motion} from 'motion/react';

interface OrnamentalDividerProps {
  variant?: 'lotus' | 'crest' | 'floral';
  className?: string;
}

export function OrnamentalDivider({variant = 'lotus', className = ''}: OrnamentalDividerProps) {
  return (
    <motion.div
      initial={{opacity: 0, scaleX: 0.88}}
      whileInView={{opacity: 1, scaleX: 1}}
      viewport={{once: true, margin: '-40px'}}
      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
      className={`flex items-center justify-center gap-4 my-6 ${className}`}
      aria-hidden="true"
    >
      <div className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-r from-transparent via-[#C89B3C]/65 to-[#EBD08A]" />
      {variant === 'lotus' && (
        <svg className="w-9 h-7 text-[#EBD08A] shrink-0" viewBox="0 0 40 30" fill="none">
          <path
            d="M20 3C17.2 8.8 16.5 14.5 20 20C23.5 14.5 22.8 8.8 20 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <path
            d="M20 20C14.2 17.5 10.6 12.2 10.5 7.2C14.8 9.2 18.2 13.8 20 20Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M20 20C25.8 17.5 29.4 12.2 29.5 7.2C25.2 9.2 21.8 13.8 20 20Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M20 20C13.8 21.5 8 19.6 4.5 15.2C9.5 15.6 14.5 17 20 20Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M20 20C26.2 21.5 32 19.6 35.5 15.2C30.5 15.6 25.5 17 20 20Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="20" cy="24.5" r="1.5" fill="currentColor" />
        </svg>
      )}
      {variant === 'crest' && (
        <svg className="w-7 h-7 text-[#EBD08A] shrink-0" viewBox="0 0 28 28" fill="none">
          <rect
            x="14"
            y="3"
            width="15.5"
            height="15.5"
            transform="rotate(45 14 3)"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <circle cx="14" cy="14" r="3.2" fill="currentColor" />
        </svg>
      )}
      {variant === 'floral' && (
        <svg className="w-10 h-6 text-[#D9A79C] shrink-0" viewBox="0 0 44 24" fill="none">
          <circle cx="22" cy="12" r="3.5" stroke="#EBD08A" strokeWidth="1.2" fill="#C89B3C" fillOpacity="0.3" />
          <path d="M16 12C12 8.5 7 9.5 4 12C7 14.5 12 15.5 16 12Z" stroke="#EBD08A" strokeWidth="1" />
          <path d="M28 12C32 8.5 37 9.5 40 12C37 14.5 32 15.5 28 12Z" stroke="#EBD08A" strokeWidth="1" />
        </svg>
      )}
      <div className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-l from-transparent via-[#C89B3C]/65 to-[#EBD08A]" />
    </motion.div>
  );
}
