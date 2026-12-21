import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, PartyPopper, Star, X } from 'lucide-react';
import {
  CELEBRATION_OPTIONS,
  GALLERY_ITEMS,
  GUEST_REVIEWS,
  RESTAURANT,
} from '../data/restaurant';

interface GalleryAndReviewsProps {
  onOpenReserve: (defaultOccasion?: string) => void;
}

export default function GalleryAndReviews({ onOpenReserve }: GalleryAndReviewsProps) {
  const [selectedImage, setSelectedImage] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      className="grain-overlay relative bg-[#0e0b09] py-20 text-[#f5ede2] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Gallery Header */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e7b46a]">
              The Atmosphere · {RESTAURANT.photoCount} Guest Photos
            </p>
            <h2 className="font-display mt-3 text-4xl font-medium leading-[1.05] text-[#fbf5ec] sm:text-5xl lg:text-[3.5rem]">
              Golden Hours &amp; <span className="italic text-[#e7b46a]">Full Tables</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#efe3d4]/70">
            Tap any frame to view full-screen. Designed for memorable family nights, birthday
            dinners, and relaxed rooftop evenings.
          </p>
        </div>

        {/* Editorial Bento Gallery */}
        <div className="mt-12 grid auto-rows-[210px] grid-cols-1 gap-4 sm:auto-rows-[235px] md:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.src}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              onClick={() => setSelectedImage(item)}
              className={`group relative cursor-pointer overflow-hidden rounded-[22px] border border-[#e7b46a]/15 text-left ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0b09]/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 sm:p-5">
                <span className="font-display text-xl font-medium text-[#fbf5ec]">
                  {item.caption}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e7b46a]/40 bg-[#0e0b09]/70 text-[#e7b46a] opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Private Events Callout */}
        <div className="mt-20 overflow-hidden rounded-[28px] border border-[#e7b46a]/25 bg-gradient-to-br from-[#1d150f] via-[#17110d] to-[#120d0a] p-7 sm:p-11 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e7b46a]/30 bg-[#d38d42]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e7b46a]">
                <PartyPopper className="h-3.5 w-3.5" />
                Private Gatherings
              </div>
              <h3 className="font-display mt-4 text-4xl font-medium leading-[1.06] text-[#fbf5ec] sm:text-5xl">
                Celebrate Under the <span className="italic text-[#e7b46a]">Stars</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#efe3d4]/75">
                Reserve a decorated corner table for two or host the whole family for birthdays,
                anniversaries, and festive dinners with tailored veg &amp; multi-cuisine spreads.
              </p>
              <button
                type="button"
                onClick={() => onOpenReserve('Birthday / Private Celebration')}
                className="mt-7 cursor-pointer rounded-full bg-[#d38d42] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#140e0a] transition-colors hover:bg-[#e7b46a]"
              >
                Plan Your Event
              </button>
            </div>

            <div className="grid gap-4 lg:col-span-7">
              {CELEBRATION_OPTIONS.map((opt, idx) => (
                <div
                  key={opt.title}
                  className="flex items-start gap-4 rounded-2xl border border-[#f5ede2]/10 bg-[#0e0b09]/50 p-5"
                >
                  <span className="font-display text-2xl font-semibold text-[#e7b46a]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-semibold text-[#fbf5ec]">{opt.title}</h4>
                    <p className="mt-1 text-sm text-[#efe3d4]/70">{opt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Google Reviews Section */}
        <div className="mt-24">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e7b46a]">
                Guest Voices · Verified Google Reviews
              </p>
              <h2 className="font-display mt-3 text-4xl font-medium text-[#fbf5ec] sm:text-5xl">
                Loved Across <span className="italic text-[#e7b46a]">Madhepura</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[#e7b46a]/25 bg-[#17120e] px-5 py-3">
              <span className="font-display text-4xl font-semibold leading-none text-[#e7b46a]">
                {RESTAURANT.rating}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#e7b46a]">
                  {[1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[#e7b46a]" />
                  ))}
                  <Star className="h-3.5 w-3.5 fill-[#e7b46a]/40" />
                </div>
                <p className="mt-0.5 text-[11px] text-[#efe3d4]/70">
                  Based on {RESTAURANT.reviewCount} Google reviews
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-[24px] border border-[#f5ede2]/10 bg-[#15100d] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#e7b46a]">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#e7b46a]" />
                      ))}
                    </div>
                    <span className="rounded-full border border-[#e7b46a]/25 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#e7b46a]">
                      {review.tag}
                    </span>
                  </div>
                  <p className="font-display mt-5 text-2xl italic leading-snug text-[#fbf5ec]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-7 border-t border-[#f5ede2]/10 pt-4">
                  <p className="text-sm font-semibold text-[#fbf5ec]">{review.author}</p>
                  <p className="text-xs text-[#efe3d4]/55">
                    {review.role} · {review.date}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090705]/92 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setSelectedImage(null)}
              className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e7b46a]/40 bg-[#140f0b] text-[#fbf5ec] hover:text-[#e7b46a]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.figure
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl overflow-hidden rounded-2xl border border-[#e7b46a]/25 bg-[#120d0a]"
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[75vh] w-full object-contain"
              />
              <figcaption className="flex items-center justify-between px-6 py-4">
                <span className="font-display text-2xl text-[#fbf5ec]">{selectedImage.caption}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-[#e7b46a]">
                  The Roof Top · Madhepura
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
