import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import SignatureShowcase from './components/SignatureShowcase';
import InteractiveMenu from './components/InteractiveMenu';
import GalleryAndReviews from './components/GalleryAndReviews';
import VisitSection from './components/VisitSection';
import ReserveModal from './components/ReserveModal';
import Footer from './components/Footer';
import { RESTAURANT } from './data/restaurant';

export default function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [occasion, setOccasion] = useState('Family Dinner');

  const handleOpenReserve = (defaultOccasion = 'Family Dinner') => {
    setOccasion(defaultOccasion);
    setReserveOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0e0b09] text-[#f5ede2]">
      <Navbar onOpenReserve={handleOpenReserve} />

      <main>
        <Hero onOpenReserve={handleOpenReserve} />
        <StorySection />
        <SignatureShowcase />
        <InteractiveMenu />
        <GalleryAndReviews onOpenReserve={handleOpenReserve} />
        <VisitSection onOpenReserve={handleOpenReserve} />
      </main>

      <Footer />

      {/* Floating WhatsApp Quick Concierge Button */}
      <a
        href={`https://wa.me/${RESTAURANT.phoneRaw}?text=${encodeURIComponent(
          'Namaste! I would like to inquire about table availability at The Roof Top Restaurant, Madhepura.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[#e7b46a]/40 bg-[#1a130e]/95 px-4 py-3 text-xs font-semibold text-[#fbf5ec] shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#44b96c] hover:text-[#44b96c]"
      >
        <MessageCircle className="h-4 w-4 text-[#44b96c]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <ReserveModal
        open={reserveOpen}
        defaultOccasion={occasion}
        onClose={() => setReserveOpen(false)}
      />
    </div>
  );
}
