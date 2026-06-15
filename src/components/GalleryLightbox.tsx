import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, ArrowLeft, ArrowRight, ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GalleryLightbox() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'store' | 'sweets' | 'party' | 'packaging'>('all');

  const filters = [
    { key: 'all' as const, label: 'Todos' },
    { key: 'sweets' as const, label: 'Doces & Chocolates' },
    { key: 'party' as const, label: 'Artigos de Festa' },
    { key: 'packaging' as const, label: 'Embalagens' },
    { key: 'store' as const, label: 'Nossa Loja' },
  ];

  // Filtering Logic
  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  // Lightbox Navigation Logic
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(i => i.id === selectedItem.id);
    const prevIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    setSelectedItem(filteredItems[prevIndex]);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(i => i.id === selectedItem.id);
    const nextIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1;
    setSelectedItem(filteredItems[nextIndex]);
  };

  return (
    <section id="galeria" className="py-24 bg-gradient-to-b from-[#141212] to-[#0D0C0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-red uppercase font-mono text-xs tracking-widest font-bold block mb-2">
            CONHEÇA NOSSO ESPAÇO
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Galeria <span className="text-brand-yellow">Edinho Doces</span>
          </h2>
          <p className="text-stone-400 text-sm mt-2">
            Navegue pelas fotos reais dos nossos corredores, vitrines e novidades especiais para suas comemorações.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-semibold border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-brand-red text-white border-brand-red shadow-lg shadow-brand-red/20 scale-[1.02]'
                    : 'bg-stone-900 text-stone-400 border-white/5 hover:text-white hover:bg-stone-800'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Pictures Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedItem(item)}
                className="group relative h-72 rounded-2xl overflow-hidden bg-stone-900 border border-white/5 shadow-lg cursor-pointer"
              >
                {/* Image element */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300 z-10 flex flex-col justify-end p-6">
                  {/* Category Pill Tag */}
                  <span className="w-fit px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-widest text-[#FFC107] bg-[#1a1102]/80 border border-brand-yellow/20 mb-2">
                    {item.categoryLabel}
                  </span>
                  
                  <h3 className="font-display font-bold text-lg text-white transform group-hover:translate-x-1 transition-transform duration-300">
                    {item.title}
                  </h3>
                  
                  {/* Magnifying glass button overlay */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-black/60 border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Fullscreen Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
          >
            {/* Close button top right */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-8 z-55 w-12 h-12 rounded-xl bg-stone-900 hover:bg-stone-800 border border-white/10 text-white flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all"
              aria-label="Fechar"
            >
              <X size={24} />
            </button>

            {/* Lightbox content block */}
            <div 
              className="relative max-w-4xl w-full bg-[#121214] border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl z-50"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Image side */}
              <div className="relative md:w-3/5 h-[300px] sm:h-[400px] md:h-[480px] bg-stone-950 flex items-center justify-center">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />

                {/* Arrow navigation inside image */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/5 text-white flex items-center justify-center hover:bg-black hover:scale-105 active:scale-90 transition-all cursor-pointer"
                  aria-label="Anterior"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/5 text-white flex items-center justify-center hover:bg-black hover:scale-105 active:scale-90 transition-all cursor-pointer"
                  aria-label="Próximo"
                >
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Text metadata side */}
              <div className="p-6 sm:p-8 md:w-2/5 flex flex-col justify-between bg-stone-900 relative">
                <div>
                  <span className="px-3 py-1 bg-brand-red/10 border border-brand-red/25 text-brand-red font-mono text-[10px] tracking-widest uppercase rounded-full font-bold">
                    {selectedItem.categoryLabel}
                  </span>
                  
                  <h3 className="font-display font-extrabold text-2xl text-white mt-4 tracking-tight leading-tight">
                    {selectedItem.title}
                  </h3>
                  
                  <p className="text-stone-300 text-sm mt-4 leading-relaxed font-sans">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-stone-400 text-xs">
                    <ImageIcon size={14} className="text-brand-yellow" />
                    <span>Edinho Doces Oficial</span>
                  </div>
                  <span className="text-xs text-stone-500 font-mono">2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
