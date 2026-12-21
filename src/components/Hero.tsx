import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, MapPin, Star, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

interface HeroProps {
  onOpenReserve: (defaultOccasion?: string) => void;
}

export default function Hero({ onOpenReserve }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0e0b09]"
    >
      {/* Background Rooftop Photography with Subtle Breathing Zoom */}
      <motion.div
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-rooftop.jpg"
          alt="The Roof Top Restaurant open-air terrace lit with warm Edison string lights at twilight in Madhepura"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Crafted Twilight Vignette for High-Contrast Editorial Readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0c0907]/95 via-[#0e0b09]/72 to-[#0e0b09]/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0b09] via-transparent to-[#0e0b09]/55" />

      {/* Hero Center Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-12 pt-32 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="inline-flex flex-wrap items-center gap-3 rounded-full border border-[#e7b46a]/30 bg-[#140f0b]/75 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#e7b46a]">
              <span className="h-2 w-2 rounded-full bg-[#44b96c] shadow-[0_0_8px_#44b96c]" />
              Open · Closes {RESTAURANT.closingTime}
            </span>
            <span className="h-3 w-px bg-[#f5ede2]/20" />
            <span className="flex items-center gap-1 text-[11px] font-medium text-[#f5ede2]/90">
              <Star className="h-3 w-3 fill-[#e7b46a] text-[#e7b46a]" />
              {RESTAURANT.rating} ({RESTAURANT.reviewCount} Google Reviews)
            </span>
          </motion.div>

          {/* Devanagari Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="font-devanagari mt-7 text-base tracking-[0.14em] text-[#e7b46a] sm:text-lg"
          >
            {RESTAURANT.hindiName} · मधेपुरा
          </motion.p>

          {/* Main Display Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="font-display text-balance mt-2 text-5xl font-medium leading-[0.98] tracking-[-0.015em] text-[#fbf5ec] sm:text-7xl lg:text-[5.5rem]"
          >
            Dining Above
            <br />
            <span className="italic font-normal text-[#e7b46a]">Madhepura’s</span> Skyline
          </motion.h1>

          {/* Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#efe3d4]/85 sm:text-lg"
          >
            Warm string lights, family hospitality, and rich pure vegetarian &amp; multi-cuisine
            favourites served under the open Bihar sky — right near Block, Madhepura.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.54 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenReserve('Rooftop Terrace Table')}
              className="group flex cursor-pointer items-center gap-2.5 rounded-full bg-[#d38d42] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#140e0a] shadow-[0_10px_30px_rgba(211,141,66,0.35)] transition-all hover:bg-[#e7b46a] active:scale-[0.98]"
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Reserve a Table</span>
            </button>

            <a
              href={RESTAURANT.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full border border-[#f5ede2]/30 bg-[#140f0b]/55 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#fbf5ec] backdrop-blur-md transition-all hover:border-[#e7b46a] hover:text-[#e7b46a]"
            >
              <span>Order Online</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Compact Location Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.68 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#efe3d4]/70"
          >
            <a
              href={RESTAURANT.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-[#e7b46a]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#e7b46a]" />
              {RESTAURANT.addressLine1}, {RESTAURANT.addressLine2}
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#e7b46a]" />
              Avg. {RESTAURANT.avgCost}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hairline Highlights Strip */}
      <div className="relative z-10 border-t border-[#f5ede2]/12 bg-[#0e0b09]/70 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#f5ede2]/10 px-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          {[
            { top: '406+', bottom: 'Google Reviews' },
            { top: '708+', bottom: 'Guest Photos' },
            { top: 'Pure Veg', bottom: 'Extensive Options' },
            { top: 'LGBTQ+', bottom: 'Welcoming Space' },
          ].map((stat) => (
            <div key={stat.bottom} className="flex flex-col py-4 sm:items-center sm:py-5">
              <span className="font-display text-2xl font-medium tracking-wide text-[#e7b46a] sm:text-3xl">
                {stat.top}
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#efe3d4]/70">
                {stat.bottom}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
