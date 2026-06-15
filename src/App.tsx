import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { INSTITUTIONAL_INFO } from './data';

import Loader from './components/Loader';
import BackgroundParticles from './components/BackgroundParticles';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductsCarousel from './components/ProductsCarousel';
import Differentials from './components/Differentials';
import GalleryLightbox from './components/GalleryLightbox';
import AnimatedCounters from './components/AnimatedCounters';
import Testimonials from './components/Testimonials';
import LocationContact from './components/LocationContact';
import CtaFinal from './components/CtaFinal';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Immersive Loader Splash Screen */}
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main Landing Content */}
      <div className="relative min-h-screen bg-brand-dark overflow-x-hidden select-none selection:bg-brand-red selection:text-white">
        
        {/* Floating Candy Particles drifting in background */}
        <BackgroundParticles />

        {/* Global Structural Layout */}
        <Header />
        
        <main>
          {/* 1. Hero Banner */}
          <Hero />

          {/* 2. Interactive Product Categories Sliders */}
          <ProductsCarousel />

          {/* 3. Unique Brand Differentials */}
          <Differentials />

          {/* 4. Stat counters (Animate when scrolled into view) */}
          <AnimatedCounters />

          {/* 5. Modern Filterable Photo Gallery with Fullscreen Lightbox */}
          <GalleryLightbox />

          {/* 6. High-fidelity Testimony Carousel */}
          <Testimonials />

          {/* 7. Actual Google Maps localization, clock schedules, and direct quick links */}
          <LocationContact />

          {/* 8. Conversion focused Final CTA */}
          <CtaFinal />
        </main>

        {/* 9. Cohesive semantic footer */}
        <Footer />

        {/* Fast Floating Sticky WhatsApp Button bottom right */}
        <AnimatePresence>
          {!loading && (
            <motion.a
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
              href={INSTITUTIONAL_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              id="sticky-float-whatsapp"
              className="fixed bottom-6 right-6 z-30 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 shadow-[0_4px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] cursor-pointer transition-all duration-300 md:bottom-8 md:right-8"
              aria-label="Chamar no WhatsApp"
            >
              <MessageCircle size={28} className="fill-current" />
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
