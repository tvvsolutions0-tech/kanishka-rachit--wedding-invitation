import { Volume2, VolumeX } from 'lucide-react';

interface AudioControlProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function AudioControl({ isPlaying, onToggle }: AudioControlProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      title={isPlaying ? 'Mute music' : 'Play music'}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 min-h-[44px] min-w-[44px] px-3 rounded-full bg-ivory/90 backdrop-blur-md border border-gold/45 text-burgundy shadow-md shadow-burgundy/10 hover:bg-ivory transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 text-burgundy shrink-0" />
          <span
            className="hidden sm:flex items-end gap-[2px] h-3"
            aria-hidden="true"
          >
            <span
              className="w-[2px] h-full bg-gold origin-bottom"
              style={{ animation: 'soundBar 0.9s ease-in-out infinite' }}
            />
            <span
              className="w-[2px] h-full bg-burgundy origin-bottom"
              style={{ animation: 'soundBar 0.7s ease-in-out 0.15s infinite' }}
            />
            <span
              className="w-[2px] h-full bg-gold origin-bottom"
              style={{ animation: 'soundBar 1.05s ease-in-out 0.3s infinite' }}
            />
          </span>
        </>
      ) : (
        <VolumeX className="w-4 h-4 text-ink-muted shrink-0" />
      )}
      <span className="sr-only sm:not-sr-only sm:text-[10px] sm:font-medium sm:tracking-[0.18em] sm:uppercase whitespace-nowrap">
        {isPlaying ? 'Sound On' : 'Sound Off'}
      </span>
    </button>
  );
}
