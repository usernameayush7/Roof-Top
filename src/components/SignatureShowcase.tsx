import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { RESTAURANT, SIGNATURE_DISHES } from '../data/restaurant';

export default function SignatureShowcase() {
  const buildOrderLink = (dishName: string) => {
    const text = encodeURIComponent(
      `Namaste! I saw ${dishName} on The Roof Top Restaurant website and would like to inquire / order.`
    );
    return `https://wa.me/${RESTAURANT.phoneRaw}?text=${text}`;
  };

  return (
    <section
      id="signatures"
      className="grain-overlay relative overflow-hidden bg-[#0e0b09] py-20 text-[#f5ede2] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e7b46a]">
              From Our Kitchen · सबसे लोकप्रिय
            </p>
            <h2 className="font-display mt-3 text-4xl font-medium leading-[1.05] text-[#fbf5ec] sm:text-5xl lg:text-[3.5rem]">
              House <span className="italic text-[#e7b46a]">Signatures</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#efe3d4]/75 sm:text-base">
              Four beloved plates that regulars order first — crafted fresh with whole spices,
              tandoori char, and generous portions ideal for sharing.
            </p>
          </div>
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 border-b border-[#e7b46a]/50 pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#e7b46a] transition-colors hover:border-[#e7b46a] hover:text-[#fbf5ec]"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* 2x2 Editorial Dish Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:gap-8">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[#e7b46a]/15 bg-[#16110d] transition-all duration-500 hover:border-[#e7b46a]/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
            >
              {/* Dish Photography */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1e1712]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16110d]/90 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-[#e7b46a]/40 bg-[#0e0b09]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e7b46a] backdrop-blur-md">
                  {dish.tag}
                </span>
                <span className="absolute bottom-4 right-4 rounded-full bg-[#e7b46a] px-3.5 py-1 text-sm font-bold text-[#140e0a] shadow-lg">
                  ₹{dish.price}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={dish.veg ? 'veg-dot' : 'nonveg-dot'} title="Pure Vegetarian" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#efe3d4]/60">
                      {dish.category}
                    </span>
                  </div>
                  <span className="font-devanagari text-xs text-[#e7b46a]/85">{dish.hindi}</span>
                </div>

                <h3 className="font-display mt-3 text-3xl font-medium text-[#fbf5ec] transition-colors group-hover:text-[#e7b46a]">
                  {dish.name}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#efe3d4]/75">
                  {dish.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#f5ede2]/10 pt-4">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#efe3d4]/50">
                    Dine-In · Takeaway
                  </span>
                  <a
                    href={buildOrderLink(dish.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e7b46a] transition-colors hover:text-[#fbf5ec]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Ask / Order
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
