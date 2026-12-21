import { motion } from 'framer-motion';
import { HeartHandshake, Leaf, Sparkles, Users } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

const PILLARS = [
  {
    icon: Leaf,
    title: 'Pure Veg–First Kitchen',
    desc: 'Extensive vegetarian starters, paneer classics, thalis, sizzlers, and biryanis prepared fresh to order.',
  },
  {
    icon: Users,
    title: 'Built for Families',
    desc: 'Comfortable seating and calm music designed for parents, elders, friends, and celebratory dinners alike.',
  },
  {
    icon: Sparkles,
    title: 'Open-Air Rooftop Glow',
    desc: 'Warm string lights, greenery, and evening breezes bringing metro-style dining ambience to Madhepura.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm & Inclusive',
    desc: 'Proudly LGBTQ+ friendly and welcoming to every guest walking up for lunch, snacks, or late dinner.',
  },
];

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#f6efe6] py-20 text-[#1d1510] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[26px] shadow-[0_28px_70px_rgba(32,20,10,0.18)]">
              <img
                src="/images/dining-ambiance.jpg"
                alt="Inside The Roof Top Restaurant arched family lounge opening to the terrace"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Editorial Floating Caption Card */}
            <div className="mt-4 rounded-2xl border border-[#7f5232]/20 bg-[#fffaf3] p-5 shadow-[0_18px_40px_rgba(32,20,10,0.12)] sm:absolute sm:-bottom-8 sm:-right-6 sm:mt-0 sm:max-w-[270px]">
              <p className="font-devanagari text-xs font-semibold text-[#9a5c24]">
                मधेपुरा की पहचान
              </p>
              <p className="font-display mt-1 text-2xl font-semibold leading-tight text-[#1d1510]">
                Patna &amp; Delhi–style hospitality, right at home.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5c493a]">
                Open every evening until {RESTAURANT.closingTime} near Block, Bihar 852113.
              </p>
            </div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9a5c24]">
              Our Story · About Us
            </p>
            <h2 className="font-display mt-3 text-4xl font-medium leading-[1.05] text-[#1d1510] sm:text-5xl lg:text-[3.4rem]">
              Where evenings linger under{' '}
              <span className="italic text-[#a36222]">warm lights</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4f3e31] sm:text-[17px]">
              For families and friends across Madhepura, <strong className="font-semibold text-[#1d1510]">The Roof Top Restaurant</strong> was built with a simple dream: you shouldn’t have to drive to another city for an elevated evening dinner.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5c493a]">
              Step off the busy street near Block into a calm rooftop terrace glowing with golden
              lanterns. From slow-simmered Paneer Lababdar and smoky sizzlers to chilled mocktails
              and festive Mahabhoj Thalis, every plate is crafted to turn everyday dinners into
              shared celebrations.
            </p>

            {/* Four Pillars Grid */}
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#7f5232]/15 bg-[#fffaf3]/85 p-4 transition-colors hover:border-[#b56d2a]/40"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d38d42]/15 text-[#9a5c24]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-[#1d1510]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5c493a]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
