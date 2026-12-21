import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

interface NavbarProps {
  onOpenReserve: (defaultOccasion?: string) => void;
}

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Signatures', href: '#signatures' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
];

export default function Navbar({ onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0e0b09]/88 backdrop-blur-xl border-b border-[#e7b46a]/15 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#0e0b09]/80 via-[#0e0b09]/35 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Lockup */}
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e7b46a]/45 bg-[#1a130e]/80 text-[#e7b46a] transition-transform duration-300 group-hover:scale-105">
              <span className="font-display text-lg font-semibold leading-none tracking-tight">
                RT
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-xl font-semibold leading-none tracking-[0.02em] text-[#f8efe3] sm:text-2xl">
                The Roof Top
              </span>
              <span className="font-devanagari mt-0.5 text-[10px] tracking-[0.12em] text-[#e7b46a]/90">
                द रूफ टॉप रेस्टोरेंट
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs font-medium uppercase tracking-[0.2em] text-[#efe3d4]/85 transition-colors hover:text-[#e7b46a]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={RESTAURANT.telHref}
              className="flex items-center gap-2 rounded-full border border-[#f5ede2]/15 bg-[#18120e]/60 px-4 py-2 text-xs font-medium tracking-wider text-[#f5ede2]/90 transition-all hover:border-[#e7b46a]/50 hover:text-[#e7b46a]"
            >
              <Phone className="h-3.5 w-3.5 text-[#e7b46a]" />
              <span>{RESTAURANT.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenReserve('Family Dinner')}
              className="cursor-pointer rounded-full bg-[#d38d42] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#140e0a] shadow-[0_6px_22px_rgba(211,141,66,0.3)] transition-all hover:bg-[#e7b46a] hover:shadow-[0_8px_28px_rgba(231,180,106,0.4)] active:scale-[0.98]"
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e7b46a]/30 bg-[#17120e]/80 text-[#f5ede2] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[68px] z-40 border-b border-[#e7b46a]/20 bg-[#0e0b09]/96 px-6 py-7 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display border-b border-[#f5ede2]/10 pb-3 text-2xl text-[#f8efe3] transition-colors hover:text-[#e7b46a]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve('Family Dinner');
                }}
                className="w-full cursor-pointer rounded-full bg-[#d38d42] py-3.5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#140e0a]"
              >
                Reserve a Table
              </button>
              <a
                href={RESTAURANT.orderOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-[#e7b46a]/40 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#f5ede2]"
              >
                Order Online
              </a>
              <a
                href={RESTAURANT.telHref}
                className="mt-1 flex items-center justify-center gap-2 py-2 text-sm text-[#e7b46a]"
              >
                <Phone className="h-4 w-4" />
                {RESTAURANT.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
