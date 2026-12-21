import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2, MessageCircle, Users, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

interface ReserveModalProps {
  open: boolean;
  defaultOccasion: string;
  onClose: () => void;
}

const TIME_SLOTS = ['1:00 PM', '2:30 PM', '5:30 PM', '7:00 PM', '8:00 PM', '9:00 PM'];
const SEATING_OPTIONS = ['Open-Air Rooftop Terrace', 'Indoor Family Lounge'];

export default function ReserveModal({ open, defaultOccasion, onClose }: ReserveModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('4');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('7:00 PM');
  const [seating, setSeating] = useState(SEATING_OPTIONS[0]);
  const [occasion, setOccasion] = useState(defaultOccasion);
  const [vegTable, setVegTable] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setOccasion(defaultOccasion || 'Family Dinner');
    if (open) setSubmitted(false);
  }, [defaultOccasion, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const message = encodeURIComponent(
      `Namaste The Roof Top Restaurant!\n` +
        `I'd like to request a reservation:\n` +
        `• Name: ${name || 'Guest'}\n` +
        `• Phone: ${phone || 'Not shared'}\n` +
        `• Guests: ${guests}\n` +
        `• Date: ${date}\n` +
        `• Time: ${time}\n` +
        `• Seating: ${seating}\n` +
        `• Occasion: ${occasion}\n` +
        `• Preference: ${vegTable ? 'Pure Vegetarian Table' : 'Veg & Non-Veg Mixed'}`
    );
    window.open(`https://wa.me/${RESTAURANT.phoneRaw}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080604]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reserve-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-[#e7b46a]/30 bg-[#15100d] p-6 pb-8 text-[#fbf5ec] shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:p-8 sm:pb-10"
          >
            <button
              type="button"
              aria-label="Close reservation modal"
              onClick={onClose}
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5ede2]/15 text-[#efe3d4]/80 transition-colors hover:border-[#e7b46a] hover:text-[#e7b46a]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-devanagari text-xs tracking-[0.14em] text-[#e7b46a]">
              {RESTAURANT.hindiName}
            </p>
            <h3
              id="reserve-modal-title"
              className="font-display mt-1 text-3xl font-medium text-[#fbf5ec] sm:text-4xl"
            >
              Reserve Your <span className="italic text-[#e7b46a]">Table</span>
            </h3>
            <p className="mt-1.5 text-xs text-[#efe3d4]/65">
              Zero booking fee — sends your request straight to our team on WhatsApp ({RESTAURANT.phoneDisplay}).
            </p>

            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#44b96c]" />
                <h4 className="font-display mt-4 text-3xl text-[#fbf5ec]">
                  WhatsApp Request Opened!
                </h4>
                <p className="mx-auto mt-2 max-w-sm text-sm text-[#efe3d4]/75">
                  Thank you{name ? `, ${name}` : ''}. Just tap Send in WhatsApp and our rooftop
                  host will confirm your table for <strong className="text-[#e7b46a]">{guests} guests</strong> at{' '}
                  <strong className="text-[#e7b46a]">{time}</strong>.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={RESTAURANT.telHref}
                    className="rounded-full border border-[#e7b46a]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#e7b46a]"
                  >
                    Call {RESTAURANT.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-full bg-[#d38d42] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#140e0a]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/70">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohit Kumar"
                      className="mt-1.5 w-full rounded-xl border border-[#f5ede2]/15 bg-[#0e0b09] px-3.5 py-2.5 text-sm text-[#fbf5ec] placeholder:text-[#efe3d4]/30 focus:border-[#e7b46a] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/70">
                      Mobile Number
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98765 43210"
                      className="mt-1.5 w-full rounded-xl border border-[#f5ede2]/15 bg-[#0e0b09] px-3.5 py-2.5 text-sm text-[#fbf5ec] placeholder:text-[#efe3d4]/30 focus:border-[#e7b46a] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/70">
                      <Calendar className="h-3.5 w-3.5 text-[#e7b46a]" /> Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#f5ede2]/15 bg-[#0e0b09] px-3.5 py-2.5 text-sm text-[#fbf5ec] focus:border-[#e7b46a] focus:outline-none [color-scheme:dark]"
                    />
                  </label>
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/70">
                      <Users className="h-3.5 w-3.5 text-[#e7b46a]" /> Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#f5ede2]/15 bg-[#0e0b09] px-3.5 py-2.5 text-sm text-[#fbf5ec] focus:border-[#e7b46a] focus:outline-none"
                    >
                      {['2', '3', '4', '5', '6', '8', '10', '12+'].map((count) => (
                        <option key={count} value={count}>
                          {count} Guests
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Time Slots */}
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/70">
                    Preferred Time
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`cursor-pointer rounded-lg border py-2 text-xs font-medium transition-all ${
                          time === slot
                            ? 'border-[#e7b46a] bg-[#e7b46a] text-[#140e0a]'
                            : 'border-[#f5ede2]/15 bg-[#0e0b09] text-[#efe3d4]/80 hover:border-[#e7b46a]/50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seating & Occasion */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/70">
                      Seating
                    </span>
                    <select
                      value={seating}
                      onChange={(e) => setSeating(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#f5ede2]/15 bg-[#0e0b09] px-3.5 py-2.5 text-sm text-[#fbf5ec] focus:border-[#e7b46a] focus:outline-none"
                    >
                      {SEATING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe3d4]/70">
                      Occasion
                    </span>
                    <input
                      type="text"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#f5ede2]/15 bg-[#0e0b09] px-3.5 py-2.5 text-sm text-[#fbf5ec] focus:border-[#e7b46a] focus:outline-none"
                    />
                  </label>
                </div>

                {/* Veg Preference Toggle */}
                <div className="flex items-center justify-between rounded-xl border border-[#f5ede2]/12 bg-[#0e0b09]/70 px-4 py-3">
                  <span className="flex items-center gap-2 text-xs text-[#efe3d4]/85">
                    <span className="veg-dot" /> Prefer a Pure Vegetarian table setup?
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={vegTable}
                    onClick={() => setVegTable((v) => !v)}
                    className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
                      vegTable ? 'bg-[#2f7d45]' : 'bg-[#3b2f26]'
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        vegTable ? 'left-6' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#d38d42] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#140e0a] transition-colors hover:bg-[#e7b46a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirm via WhatsApp
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
