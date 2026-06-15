import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ShoppingBag, Eye } from 'lucide-react';
import { PRODUCT_CATEGORIES, INSTITUTIONAL_INFO } from '../data';

export default function ProductsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-adjust items based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 640) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalCategories = PRODUCT_CATEGORIES.length;
  const maxIndex = Math.max(0, totalCategories - itemsPerView);

  const startAutoplay = () => {
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
  };

  const stopAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [maxIndex]);

  const handlePrev = () => {
    stopAutoplay();
    setActiveIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
    startAutoplay();
  };

  const handleNext = () => {
    stopAutoplay();
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    startAutoplay();
  };

  return (
    <section id="produtos" className="relative py-24 bg-gradient-to-b from-[#0E0D0D] to-[#141212] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-brand-red uppercase font-mono text-xs tracking-widest font-bold block mb-2">
              Nossos Segmentos
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              O Que Você Encontra na <span className="text-brand-yellow">Edinho Doces</span>
            </h2>
            <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-xl">
              Confira as nossas principais categorias de delícias e suprimentos. Qualidade impecável para clientes finais, confeiteiros e revendedores.
            </p>
          </div>
          
          {/* Navigation Buttons */}
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-lg bg-[#1A1818] hover:bg-stone-800 border border-white/5 flex items-center justify-center text-stone-200 hover:text-brand-yellow hover:scale-105 active:scale-95 transition-all shadow-md group cursor-pointer"
              aria-label="Anterior"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-lg bg-[#1A1818] hover:bg-stone-800 border border-white/5 flex items-center justify-center text-stone-200 hover:text-brand-yellow hover:scale-105 active:scale-95 transition-all shadow-md group cursor-pointer"
              aria-label="Ver mais"
            >
              <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Slider Window Container */}
        <div className="relative overflow-hidden -mx-4 px-4 sm:mx-0 sm:px-0">
          <div 
            className="flex gap-6 transition-transform duration-500 ease-out py-4"
            style={{ 
              transform: `translateX(-${(activeIndex / Math.max(1, totalCategories)) * 100}%)`,
              width: `${(totalCategories / Math.max(1, itemsPerView)) * 100}%`
            }}
          >
            {PRODUCT_CATEGORIES.map((category) => {
              // Custom visual colors to make sure cards pop
              const isChoc = category.id === 'chocolates';
              const isCand = category.id === 'balas';
              const isParty = category.id === 'artigos_festa';
              const btnColorClass = isChoc 
                ? 'hover:bg-amber-700' 
                : isCand 
                  ? 'hover:bg-brand-red' 
                  : isParty 
                    ? 'hover:bg-purple-600' 
                    : 'hover:bg-brand-yellow hover:text-brand-dark';

              return (
                <div 
                  key={category.id}
                  style={{ width: `${100 / Math.max(1, totalCategories)}%` }}
                  className="flex-shrink-0"
                  onMouseEnter={stopAutoplay}
                  onMouseLeave={startAutoplay}
                >
                  <div className="group relative bg-[#1B1919] hover:bg-[#232020] rounded-2xl overflow-hidden border border-white/5 shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-[480px]">
                    
                    {/* Category Image Cover */}
                    <div className="relative h-56 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1919] to-transparent z-10 opacity-80"></div>
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      {/* Floating Indicator Badge */}
                      <span className="absolute top-4 right-4 z-20 px-3 py-1 text-[10px] font-mono tracking-widest uppercase text-white bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                        Edinho Doces
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex flex-col flex-grow relative z-20">
                      <h3 className="font-display font-black text-xl text-white group-hover:text-brand-yellow transition-colors duration-300">
                        {category.name}
                      </h3>
                      <p className="text-stone-400 text-sm mt-3 leading-relaxed flex-grow">
                        {category.description}
                      </p>

                      {/* Call to action within card */}
                      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                        <span className="text-xs text-stone-500 font-mono">Disponível em Loja</span>
                        <a
                          href={INSTITUTIONAL_INFO.whatsappLink}
                          target="_blank"
                          rel="noreferrer"
                          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-900 border border-white/10 text-stone-300 text-xs font-bold transition-all duration-300 ${btnColorClass}`}
                        >
                          <ShoppingBag size={13} />
                          Fazer Pedido
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                stopAutoplay();
                setActiveIndex(i);
                startAutoplay();
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === i ? 'w-8 bg-brand-yellow shadow-md shadow-brand-yellow/35' : 'w-2 bg-stone-700 hover:bg-stone-500'
              }`}
              aria-label={`Ir para slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
