import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Search, Sparkles, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT,
  type MenuCategory,
} from '../data/restaurant';

export default function InteractiveMenu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Main Course');
  const [vegOnly, setVegOnly] = useState(false);
  const [bestsellersOnly, setBestsellersOnly] = useState(false);
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (!trimmed && item.category !== activeCategory) return false;
      if (vegOnly && !item.veg) return false;
      if (bestsellersOnly && !item.bestseller) return false;
      if (
        trimmed &&
        !item.name.toLowerCase().includes(trimmed) &&
        !item.description.toLowerCase().includes(trimmed) &&
        !item.category.toLowerCase().includes(trimmed)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, vegOnly, bestsellersOnly, query]);

  return (
    <section id="menu" className="overflow-x-hidden bg-[#f6efe6] py-20 text-[#1d1510] sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9a5c24]">
            Our Menu · मेनू कार्ड
          </p>
          <h2 className="font-display mt-3 text-4xl font-medium leading-[1.05] text-[#1d1510] sm:text-5xl lg:text-[3.5rem]">
            Curated for <span className="italic text-[#a36222]">Every Table</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5c493a] sm:text-base">
            From crispy Indo-Chinese starters and velvety paneer gravies to celebratory thalis
            and chilled mocktails. Average meal around{' '}
            <span className="font-semibold text-[#1d1510]">{RESTAURANT.avgCost}</span>.
          </p>
        </div>

        {/* Fine Dining Print Frame */}
        <div className="mt-12 rounded-[28px] border border-[#7f5232]/20 bg-[#fffaf3] p-5 shadow-[0_26px_70px_rgba(32,20,10,0.1)] sm:p-9 lg:p-11">
          {/* Controls Bar */}
          <div className="flex flex-col gap-4 border-b border-[#7f5232]/15 pb-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d745f]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search paneer, biryani, mojito..."
                className="w-full rounded-full border border-[#7f5232]/25 bg-[#f8f2e9] py-2.5 pl-10 pr-9 text-sm text-[#1d1510] placeholder:text-[#8d745f] focus:border-[#b56d2a] focus:outline-none focus:ring-2 focus:ring-[#d38d42]/20"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-0.5 text-[#7c6551] transition-colors hover:text-[#1d1510]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Filter Toggles */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  vegOnly
                    ? 'border-[#2f7d45] bg-[#2f7d45] text-white'
                    : 'border-[#7f5232]/25 bg-[#f8f2e9] text-[#3c2d22] hover:border-[#2f7d45]/60'
                }`}
              >
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full ${
                    vegOnly ? 'bg-white' : 'bg-[#2f7d45]'
                  }`}
                />
                Pure Veg Only
              </button>

              <button
                type="button"
                onClick={() => setBestsellersOnly((b) => !b)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  bestsellersOnly
                    ? 'border-[#b56d2a] bg-[#b56d2a] text-white'
                    : 'border-[#7f5232]/25 bg-[#f8f2e9] text-[#3c2d22] hover:border-[#b56d2a]/60'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Bestsellers
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          {!query.trim() && (
            <div className="mt-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`relative shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#fffaf3]' : 'text-[#5c493a] hover:text-[#1d1510]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeMenuTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#1d1510]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Search Notice */}
          {query.trim() && (
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#5c493a]">
              <span>
                Showing <strong className="text-[#1d1510]">{filteredItems.length}</strong> matches
                for “{query.trim()}”
              </span>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="cursor-pointer font-semibold text-[#9a5c24] underline"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Menu Items Two-Column List */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${query.trim() ? 'search' : activeCategory}-${vegOnly}-${bestsellersOnly}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2"
            >
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="group border-b border-dashed border-[#7f5232]/25 pb-5 last:border-b-0"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <span className={`mt-1.5 ${item.veg ? 'veg-dot' : 'nonveg-dot'}`} />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-2xl font-semibold leading-tight text-[#1d1510] group-hover:text-[#9a5c24] transition-colors">
                              {item.name}
                            </h3>
                            {item.bestseller && (
                              <span className="rounded-full bg-[#d38d42]/18 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#9a5c24]">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#645141]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-display text-xl font-bold text-[#9a5c24]">
                        ₹{item.price}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-10 text-center">
                  <p className="font-display text-2xl text-[#5c493a]">
                    No dishes match that filter right now.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setVegOnly(false);
                      setBestsellersOnly(false);
                    }}
                    className="mt-3 cursor-pointer text-xs font-semibold uppercase tracking-[0.18em] text-[#9a5c24] underline"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#7f5232]/15 pt-7 sm:flex-row">
            <p className="text-xs text-[#6e5a49]">
              Sample indicative prices · Call{' '}
              <a href={RESTAURANT.telHref} className="font-semibold text-[#1d1510] hover:underline">
                {RESTAURANT.phoneDisplay}
              </a>{' '}
              for today’s seasonal specials &amp; family combos.
            </p>
            <a
              href={RESTAURANT.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1d1510] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#f8efe3] transition-colors hover:bg-[#9a5c24]"
            >
              <span>Order Online Now</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
