import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

export default function Footer() {
  return (
    <footer className="border-t border-[#e7b46a]/15 bg-[#0b0907] pt-16 pb-10 text-[#efe3d4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-[#f5ede2]/10 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <p className="font-devanagari text-sm tracking-[0.14em] text-[#e7b46a]">
              {RESTAURANT.hindiName}
            </p>
            <h2 className="font-display mt-1 text-4xl font-medium text-[#fbf5ec] sm:text-5xl">
              The Roof Top <span className="italic text-[#e7b46a]">Restaurant</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#efe3d4]/65">
              Open-air family dining, pure vegetarian favourites, sizzling platters, and warm
              evening hospitality right in the heart of Madhepura, Bihar.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {RESTAURANT.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#e7b46a]/20 bg-[#17120e] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e7b46a]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#efe3d4]/75">
              <li>
                <a href="#story" className="transition-colors hover:text-[#e7b46a]">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#signatures" className="transition-colors hover:text-[#e7b46a]">
                  Signature Dishes
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-[#e7b46a]">
                  Full Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#e7b46a]">
                  Gallery &amp; Reviews
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT.orderOnlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#e7b46a] hover:underline"
                >
                  Order Online <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e7b46a]">
              Visit &amp; Connect
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#efe3d4]/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e7b46a]" />
                <span>
                  {RESTAURANT.addressLine1}, {RESTAURANT.addressLine2} ({RESTAURANT.plusCode})
                </span>
              </p>
              <a
                href={RESTAURANT.telHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#e7b46a]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#e7b46a]" />
                <span>{RESTAURANT.phoneDisplay}</span>
              </a>
              <p className="pt-1 text-xs text-[#efe3d4]/55">
                Open daily · Closes {RESTAURANT.closingTime}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-xs text-[#efe3d4]/45 sm:flex-row">
          <p>© {new Date().getFullYear()} The Roof Top Restaurant, Madhepura. All rights reserved.</p>
          <p>Pure Veg Friendly · Family Restaurant · LGBTQ+ Friendly</p>
        </div>
      </div>
    </footer>
  );
}
