import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { INSTITUTIONAL_INFO } from '../data';

export default function Hero() {
  const heroImage = '/src/assets/images/edinho_doces_hero_1781526226456.jpg';

  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden md:px-6"
    >
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 1.8 }}
          className="w-full h-full"
        >
          <img
            src={heroImage}
            alt="Edinho Doces Showcase"
            className="w-full h-full object-cover object-center scale-102 filter brightness-[0.35]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        {/* Dynamic Dark Gradients for incredible readability and cinematic feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/90 to-brand-dark/45"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-brand-dark/70"></div>
        
        {/* Neon accent glow */}
        <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-brand-red/10 blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-brand-yellow/5 blur-[80px] pointer-events-none"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:text-center flex flex-col items-center">
        {/* Floating Mini Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-light border border-white/10 mb-8 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-brand-yellow animate-ping"></span>
          <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow-light font-bold flex items-center gap-1">
            <Sparkles size={11} className="inline" /> A Maior da Região
          </span>
        </motion.div>

        {/* Large Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[1.1] mb-6"
        >
          Os Melhores Doces e <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-amber-400 to-brand-red drop-shadow-sm">
            Artigos para Festa
          </span> <br />
          de Itapetininga
        </motion.h1>

        {/* Professional Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-stone-300 text-lg md:text-xl leading-relaxed font-sans font-normal mb-10"
        >
          Grande variedade de chocolates nobres, balas refrescantes, confeitos para confeitaria, embalagens sofisticadas e decorações inesquecíveis para toda festa.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4"
        >
          {/* Main WhatsApp Quote */}
          <a
            href={INSTITUTIONAL_INFO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            id="btn-hero-quote"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-brand-red via-red-600 to-rose-700 hover:from-brand-yellow hover:to-amber-500 text-white font-sans font-bold text-base rounded-xl shadow-lg shadow-brand-red/20 hover:shadow-brand-yellow/10 transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] active:translate-y-0 active:scale-95 glow-button text-center pointer-events-auto"
          >
            Solicitar Orçamento
            <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-1" />
          </a>

          {/* Secondary WhatsApp Contact */}
          <a
            href={INSTITUTIONAL_INFO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            id="btn-hero-whatsapp"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 glass-panel hover:bg-stone-800/80 text-white border border-white/10 hover:border-brand-yellow/40 font-sans font-semibold text-base rounded-xl transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 text-center pointer-events-auto"
          >
            <MessageCircle size={18} className="text-brand-yellow" />
            Chamar no WhatsApp
          </a>
        </motion.div>
        
        {/* Floating store badge cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-4xl w-full"
        >
          <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center border border-white/5">
            <span className="text-brand-yellow font-display font-black text-lg">Varejo & Atacado</span>
            <span className="text-stone-400 text-xs mt-1">Preços Sob Medida</span>
          </div>
          <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center border border-white/5">
            <span className="text-brand-red-light font-display font-black text-lg">Centro de Itapetininga</span>
            <span className="text-stone-400 text-xs mt-1">Fácil Acesso</span>
          </div>
          <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center border border-white/5">
            <span className="text-brand-yellow font-display font-black text-lg">Melhores Marcas</span>
            <span className="text-stone-400 text-xs mt-1">Qualidade Garantida</span>
          </div>
          <div className="glass-panel p-4 rounded-xl text-center flex flex-col items-center justify-center border border-white/5">
            <span className="text-brand-red-light font-display font-black text-lg">Artigos de Festa</span>
            <span className="text-stone-400 text-xs mt-1">Tudo em um Só Lugar</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
