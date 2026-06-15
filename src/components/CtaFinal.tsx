import { motion } from 'motion/react';
import { Compass, Sparkles, MessageCircle } from 'lucide-react';
import { INSTITUTIONAL_INFO } from '../data';

export default function CtaFinal() {
  const { whatsappLink, address, city, state } = INSTITUTIONAL_INFO;

  return (
    <section className="relative py-24 bg-gradient-to-t from-black via-brand-dark to-[#0E0D0D] overflow-hidden text-center">
      {/* Visual background lights for an amazing premium look */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-brand-red/10 blur-[130px] pointer-events-none"></div>
      <div className="absolute top-0 right-10 w-60 h-60 bg-brand-yellow/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        
        {/* Sparkle emblem decoration */}
        <div className="w-12 h-12 rounded-full bg-linear-to-tr from-brand-red to-brand-yellow flex items-center justify-center text-white mb-6 animate-bounce shadow-lg shadow-brand-red/20" style={{ animationDuration: '3s' }}>
          <Sparkles size={20} className="text-brand-yellow" />
        </div>

        {/* Large Heading */}
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight max-w-2xl mb-6">
          Venha Conhecer a <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-amber-400 to-brand-red-light">
            Edinho Doces
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-stone-300 text-sm sm:text-base font-sans max-w-xl mb-10 leading-relaxed">
          Venha encher seu carrinho com as guloseimas mais deliciosas, preparar ingredientes para sua confeitaria ou montar a festa dos seus sonhos. Atendimento atencioso e preços imbatíveis esperam por você!
        </p>

        {/* Large WhatsApp CTA Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          id="btn-cta-final-whatsapp"
          className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-brand-red to-rose-700 hover:from-brand-yellow hover:to-amber-500 text-white font-sans font-extrabold text-base sm:text-lg rounded-2xl shadow-2xl shadow-brand-red/35 hover:shadow-brand-yellow/15 hover:scale-105 active:scale-95 transition-all duration-300 transform glow-button cursor-pointer"
        >
          <MessageCircle size={22} className="relative z-10 group-hover:rotate-12 transition-transform" />
          <span className="relative z-10">Chamar no WhatsApp Agora</span>
        </a>

        {/* Floating Mini Map/Address Anchor */}
        <a 
          href="#localizacao" 
          className="flex items-center gap-2 text-stone-500 hover:text-brand-yellow text-xs sm:text-sm font-sans font-medium mt-8 transition-colors group cursor-pointer"
        >
          <Compass size={14} className="group-hover:rotate-45 transition-transform" />
          <span>{address}, {city} - {state}</span>
        </a>
      </div>
    </section>
  );
}
