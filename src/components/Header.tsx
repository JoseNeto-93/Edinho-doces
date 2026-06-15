import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Candy, Phone } from 'lucide-react';
import { INSTITUTIONAL_INFO } from '../data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: '#inicio' },
    { name: 'Produtos', href: '#produtos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Localização', href: '#localizacao' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 glass-header shadow-lg shadow-black/30'
            : 'py-6 bg-transparent border-b border-white/0'
        }`}
        id="navbar-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-brand-red to-rose-700 flex items-center justify-center shadow-lg shadow-brand-red/30 group-hover:scale-105 transition-all duration-300">
                <Candy className="text-brand-yellow w-5 h-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl leading-none tracking-tight text-white group-hover:text-brand-yellow transition-colors">
                  EDINHO <span className="text-brand-yellow group-hover:text-white">DOCES</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-stone-400 font-mono font-medium">
                  Itapetininga - SP
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="font-sans font-medium text-sm text-stone-300 hover:text-brand-yellow hover:-translate-y-0.5 transition-all duration-300"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Desktop CTA Action Button */}
            <div className="hidden md:flex items-center">
              <a
                href={INSTITUTIONAL_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                id="btn-whatsapp-header"
                className="group relative flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-brand-red to-rose-700 text-white font-sans font-semibold text-sm rounded-xl overflow-hidden hover:scale-105 hover:shadow-xl hover:shadow-brand-red/20 active:scale-95 transition-all duration-300 pointer-events-auto"
              >
                <div className="absolute inset-0 bg-linear-to-r from-brand-yellow to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Phone className="w-4 h-4 relative z-10 group-hover:rotate-12 transition-transform" />
                <span className="relative z-10">Fale Conosco</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center p-2 rounded-lg bg-stone-900 border border-white/5 text-stone-200 hover:text-brand-yellow active:scale-95 transition-all"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Slide-Over */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 md:hidden flex justify-end"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-4/5 max-w-sm h-full bg-[#0D0C0C] border-l border-white/5 p-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-red flex items-center justify-center">
                      <Candy className="text-brand-yellow w-4 h-4" />
                    </div>
                    <span className="font-display font-black text-md text-white">
                      EDINHO <span className="text-brand-yellow">DOCES</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-md text-stone-400 hover:text-white"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-col gap-5 mt-8">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-sans font-semibold text-lg text-stone-300 hover:text-brand-yellow transition-all"
                    >
                      {item.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="mt-auto pt-6 border-t border-white/5">
                <a
                  href={INSTITUTIONAL_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  id="btn-whatsapp-drawer"
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-brand-red text-white font-sans font-bold text-md rounded-xl shadow-lg shadow-brand-red/20 active:scale-95 transition-all text-center"
                >
                  <Phone size={18} />
                  WhatsApp
                </a>
                <p className="text-stone-500 text-xs text-center mt-4">
                  Rua Padre Albuquerque, 1670 • Centro
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
