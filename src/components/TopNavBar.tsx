import {Volume2, VolumeX} from 'lucide-react';

interface TopNavBarProps {
  isMuted: boolean;
  onToggleMute: () => void;
}

export function TopNavBar({isMuted, onToggleMute}: TopNavBarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 h-13 sm:h-14 bg-[#24060D]/85 backdrop-blur-md border-b border-[#C89B3C]/25">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#blessing"
          className="font-script text-2xl sm:text-[26px] text-gold-foil whitespace-nowrap shrink-0 leading-none pt-0.5"
        >
          Kanishka &amp; Rachit
        </a>

        {/* Zone 2: Concise Single-Line Nav Links */}
        <nav
          aria-label="Wedding sections"
          className="hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#FAF4EA]/80"
        >
          <a
            href="#invitation"
            className="hover:text-[#EBD08A] transition-colors whitespace-nowrap shrink-0"
          >
            Invitation
          </a>
          <a
            href="#save-the-date"
            className="hover:text-[#EBD08A] transition-colors whitespace-nowrap shrink-0"
          >
            Save Date
          </a>
          <a
            href="#schedule"
            className="hover:text-[#EBD08A] transition-colors whitespace-nowrap shrink-0"
          >
            Ceremonies
          </a>
          <a
            href="#venues"
            className="hover:text-[#EBD08A] transition-colors whitespace-nowrap shrink-0"
          >
            Venues
          </a>
          <a
            href="#rsvp"
            className="hover:text-[#EBD08A] transition-colors whitespace-nowrap shrink-0"
          >
            RSVP
          </a>
        </nav>

        {/* Zone 3: Single Primary Action (Music Toggle) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            className="min-h-[40px] px-3.5 py-1.5 rounded-full border border-[#C89B3C]/45 bg-[#3B0B17]/80 hover:bg-[#561224] text-[#EBD08A] text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD08A]"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isMuted ? 'Sound Off' : 'Music On'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
