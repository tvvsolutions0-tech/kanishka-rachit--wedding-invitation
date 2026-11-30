import {useState} from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'Royal Celebration',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#4A0E1E] via-[#310813] to-[#24060D] border border-[#C89B3C]/35 text-[#EBD08A] p-6 text-center ${className}`}
      >
        <svg className="w-10 h-10 mb-2 opacity-80" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M20 10L23 17L30 20L23 23L20 30L17 23L10 20L17 17L20 10Z" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="font-serif-royal text-sm tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
