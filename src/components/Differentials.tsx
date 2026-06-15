import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { DIFFERENTIALS } from '../data';

export default function Differentials() {
  // Simple mapping function to fetch the right lucide icon dynamically
  const renderIcon = (name: string, colorClass: string) => {
    switch (name) {
      case 'Sparkles':
        return <Icons.Sparkles className={`w-6 h-6 ${colorClass}`} />;
      case 'Heart':
        return <Icons.Heart className={`w-6 h-6 ${colorClass}`} />;
      case 'MapPin':
        return <Icons.MapPin className={`w-6 h-6 ${colorClass}`} />;
      case 'TrendingDown':
        return <Icons.TrendingDown className={`w-6 h-6 ${colorClass}`} />;
      case 'PartyPopper':
        return <Icons.PartyPopper className={`w-6 h-6 ${colorClass}`} />;
      case 'Award':
        return <Icons.Award className={`w-6 h-6 ${colorClass}`} />;
      default:
        return <Icons.Check className={`w-6 h-6 ${colorClass}`} />;
    }
  };

  // Motion container variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  // Motion card items
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 85, damping: 15 }
    }
  };

  return (
    <section id="diferenciais" className="relative py-24 bg-[#0A0909] overflow-hidden">
      {/* Decorative Blur Background Circles */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-brand-yellow/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-yellow uppercase font-mono text-xs tracking-widest font-bold block mb-2">
            Por Que Nos Escolher?
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Nossos Grandes <span className="text-brand-red">Diferenciais</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base mt-3">
            O compromisso da Edinho Doces é proporcionar a melhor experiência de compra para as suas festas, receitas de confeitaria ou reabastecimento comercial.
          </p>
        </div>

        {/* Differentials Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {DIFFERENTIALS.map((item, idx) => {
            // Give alternating glow/accent borders
            const isEven = idx % 2 === 0;
            const iconBg = isEven 
              ? 'bg-brand-red/10 border-brand-red/25 text-brand-red' 
              : 'bg-brand-yellow/10 border-brand-yellow/25 text-brand-yellow';
            const iconColor = isEven ? 'text-brand-red' : 'text-brand-yellow-dark';

            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="group relative p-6 sm:p-8 bg-linear-to-b from-[#151313] to-[#110F0F] hover:from-[#1E1B1B] hover:to-[#171515] rounded-2xl border border-white/5 transition-all duration-300 shadow-xl shadow-black/40 hover:shadow-brand-red/5 hover:-translate-y-1"
                id={`diff-card-${item.id}`}
              >
                {/* Decorative hover gradient corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Styled icon container */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${iconBg} mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  {renderIcon(item.iconName, iconColor)}
                </div>

                <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-yellow transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="text-stone-400 text-sm mt-3 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
