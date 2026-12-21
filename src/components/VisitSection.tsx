import { Clock, MapPin, Navigation, Phone, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

interface VisitSectionProps {
  onOpenReserve: (defaultOccasion?: string) => void;
}

export default function VisitSection({ onOpenReserve }: VisitSectionProps) {
  return (
    <section id="visit" className="bg-[#ede3d4] py-20 text-[#1d1510] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#7f5232]/20 bg-[#fffaf3] p-7 shadow-[0_24px_60px_rgba(32,20,10,0.08)] sm:p-10 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9a5c24]">
                Visit Us · पता एवं समय
              </p>
              <h2 className="font-display mt-3 text-4xl font-medium leading-[1.06] text-[#1d1510] sm:text-5xl">
                Find Us Above <span className="italic text-[#a36222]">Madhepura</span>
              </h2>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d38d42]/18 text-[#9a5c24]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7c6551]">
                      Address
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1d1510]">
                      {RESTAURANT.addressLine1}
                    </p>
                    <p className="text-sm text-[#4f3e31]">{RESTAURANT.addressLine2}</p>
                    <p className="mt-0.5 text-xs text-[#7c6551]">Plus Code: {RESTAURANT.plusCode}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d38d42]/18 text-[#9a5c24]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="w-full">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7c6551]">
                      Opening Hours
                    </p>
                    <div className="mt-1.5 space-y-1.5">
                      {RESTAURANT.hours.map((row) => (
                        <div key={row.day} className="flex items-center justify-between text-sm">
                          <span className="text-[#4f3e31]">{row.day}</span>
                          <span className="font-semibold text-[#1d1510]">{row.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d38d42]/18 text-[#9a5c24]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7c6551]">
                      Phone &amp; Bookings
                    </p>
                    <a
                      href={RESTAURANT.telHref}
                      className="mt-1 inline-block font-display text-2xl font-semibold text-[#1d1510] transition-colors hover:text-[#9a5c24]"
                    >
                      {RESTAURANT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onOpenReserve('Family Dinner')}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1d1510] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#fbf5ec] transition-colors hover:bg-[#9a5c24]"
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Book a Table
              </button>
              <a
                href={RESTAURANT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-[#1d1510]/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1d1510] transition-colors hover:border-[#9a5c24] hover:text-[#9a5c24]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Directions
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="relative isolate min-h-[380px] overflow-hidden rounded-[28px] border border-[#7f5232]/20 bg-[#d8c9b5] shadow-[0_24px_60px_rgba(32,20,10,0.08)] lg:col-span-7 lg:min-h-[500px]">
            <iframe
              title="The Roof Top Restaurant Madhepura Google Map"
              src="https://maps.google.com/maps?q=WQHV%2BCV%20Madhepura,%20Bihar&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="block h-[380px] w-full border-0 lg:h-full lg:min-h-[500px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
