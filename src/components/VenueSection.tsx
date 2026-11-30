import {motion} from 'motion/react';
import {ExternalLink, MapPin, Navigation} from 'lucide-react';
import {VENUES} from '../data/weddingData';
import {ImageWithFallback} from './ImageWithFallback';
import {OrnamentalDivider} from './OrnamentalDivider';

export function VenueSection() {
  return (
    <section
      id="venues"
      className="relative py-14 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-20">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.75}}
          className="text-center mb-12"
        >
          <p className="font-sans-clean text-xs uppercase tracking-[0.28em] text-[#EBD08A]/85">
            Jaipur, Rajasthan
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-foil mt-2">
            Celebration Venues
          </h2>
          <p className="font-sans-clean text-sm text-[#FAF4EA]/75 mt-2 max-w-xl mx-auto">
            Join us across two cherished landmarks in the Pink City as we celebrate every ritual together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {VENUES.map((venue, idx) => (
            <motion.article
              key={venue.id}
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.75, delay: idx * 0.12}}
              className="rounded-3xl border border-[#C89B3C]/45 bg-gradient-to-b from-[#450D1C]/90 to-[#29060F]/98 overflow-hidden shadow-[0_24px_55px_rgba(0,0,0,0.5)] flex flex-col"
            >
              {/* Venue Visual Illustration */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#C89B3C]/30">
                <ImageWithFallback
                  src={venue.image}
                  alt={venue.imageAlt}
                  fallbackTitle={venue.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29060F] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#F6E3AC]">
                  <MapPin className="w-3.5 h-3.5 text-[#EBD08A] shrink-0" />
                  <span>{venue.roleLabel}</span>
                </div>
              </div>

              {/* Venue Details & Directions */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-serif-royal text-2xl sm:text-3xl font-bold text-[#FAF4EA] tracking-wide">
                    {venue.name}
                  </h3>
                  <p className="font-sans-clean text-sm sm:text-base text-[#EBD08A]/90 leading-relaxed">
                    {venue.address}
                  </p>
                  <p className="font-sans-clean text-xs text-[#D9A79C] tracking-wide">
                    {venue.eventsSummary}
                  </p>
                </div>

                {/* Stylized Location Preview Ribbon + Google Maps Directions CTA */}
                <div className="pt-4 border-t border-[#C89B3C]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-xs text-[#FAF4EA]/75">
                    <span className="w-9 h-9 rounded-full border border-[#C89B3C]/45 bg-[#3B0B17] flex items-center justify-center shrink-0">
                      <Navigation className="w-4 h-4 text-[#EBD08A]" />
                    </span>
                    <span className="leading-snug">
                      Open location in Google Maps for turn-by-turn directions
                    </span>
                  </div>

                  <a
                    href={venue.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-full btn-gold-shimmer text-[#2D0912] text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap shadow-lg"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <OrnamentalDivider variant="crest" className="mt-14" />
      </div>
    </section>
  );
}
