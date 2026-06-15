import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="relative py-24 bg-gradient-to-b from-[#121111] to-[#0A0909] overflow-hidden">
      {/* Decorative accent colors */}
      <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title */}
        <div className="text-center mb-16">
          <span className="text-brand-red uppercase font-mono text-xs tracking-widest font-bold block mb-2">
            DEPOIMENTOS DOS CLIENTES
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Quem Compra, <span className="text-brand-yellow">Recomenda</span>
          </h2>
          <p className="text-stone-400 text-sm mt-2">
            Veja a opinião de quem frequenta a nossa loja física e confia na qualidade do nosso portfólio de produtos.
          </p>
        </div>

        {/* Carousel Slider Panel */}
        <div className="relative">
          <div className="absolute top-0 left-0 text-brand-red opacity-10 pointer-events-none transform -translate-x-4 -translate-y-6">
            <Quote size={120} strokeWidth={1} />
          </div>

          <div className="relative z-10 glass-panel p-8 sm:p-12 rounded-3xl border border-white/5 shadow-2xl bg-gradient-to-br from-stone-900/60 to-stone-950/80">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center text-center"
              >
                {/* Stars Rating banner */}
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className="fill-brand-yellow text-brand-yellow drop-shadow-[0_2px_4px_rgba(255,193,7,0.3)]" 
                    />
                  ))}
                </div>

                {/* Main feedback quote dialogue */}
                <p className="text-stone-200 text-base sm:text-lg italic leading-relaxed font-sans mb-8 px-2 sm:px-6">
                  "{current.comment}"
                </p>

                {/* Divider */}
                <div className="w-10 h-0.5 bg-stone-700 rounded-full mb-6"></div>

                {/* Reviewer Details */}
                <div className="flex flex-col sm:flex-row items-center gap-4 text-left">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-red shadow-lg">
                    <img 
                      src={current.avatar} 
                      alt={current.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="font-display font-bold text-white text-md">
                      {current.name}
                    </h4>
                    <p className="text-xs text-brand-yellow font-medium mt-1">
                      {current.role}
                    </p>
                    <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                      {current.date}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-xl bg-stone-900 hover:bg-stone-800 border border-white/5 flex items-center justify-center text-stone-300 hover:text-brand-yellow transition-all cursor-pointer"
              aria-label="Avaliação anterior"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-xs text-stone-500 font-mono">
              {currentIndex + 1} de {TESTIMONIALS.length}
            </span>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-xl bg-stone-900 hover:bg-stone-800 border border-white/5 flex items-center justify-center text-stone-300 hover:text-brand-yellow transition-all cursor-pointer"
              aria-label="Próxima avaliação"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
