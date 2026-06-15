import { Candy, Phone, MapPin, Clock, Eye } from 'lucide-react';
import { INSTITUTIONAL_INFO } from '../data';

export default function Footer() {
  const { name, address, neighborhood, city, state, zip, phone, whatsappLink, openingHours } = INSTITUTIONAL_INFO;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-stone-400 font-sans border-t border-white/5 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#inicio" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-brand-red flex items-center justify-center shadow-md">
                <Candy className="text-brand-yellow w-4.5 h-4.5" />
              </div>
              <span className="font-display font-black text-lg text-white">
                EDINHO <span className="text-brand-yellow">DOCES</span>
              </span>
            </a>
            
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              Sua doce distribuidora no Centro de Itapetininga/SP. Chocolates, balas, confeitos para confeitaria, itens decorativos de festa e embalagens premium.
            </p>

            {/* Custom SVG Social Media Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://www.instagram.com/edinhodoces.tatui/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-lg bg-stone-900 border border-white/5 flex items-center justify-center text-stone-400 hover:text-[#E1306C] hover:bg-white/5 transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-lg bg-stone-900 border border-white/5 flex items-center justify-center text-stone-400 hover:text-[#1877F2] hover:bg-white/5 transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links navigation anchors */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-extrabold text-white text-sm uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="hover:text-brand-yellow/95 transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-brand-yellow/95 transition-colors">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-brand-yellow/95 transition-colors">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-brand-yellow/95 transition-colors">
                  Galeria de Fotos
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-brand-yellow/95 transition-colors">
                  Localização
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts info details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-extrabold text-white text-sm uppercase tracking-wider">
              Contato
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-brand-red flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {address}<br />
                  {neighborhood} - {city}/{state}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-brand-yellow flex-shrink-0" />
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="hover:text-white hover:underline transition-all">
                  {phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Opening hours summary details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-extrabold text-white text-sm uppercase tracking-wider">
              Funcionamento
            </h4>
            <ul className="space-y-2.5 text-sm">
              {openingHours.map((h, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  <Clock size={16} className="text-[#10B981] flex-shrink-0" />
                  <span>
                    <strong>{h.days}:</strong> {h.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Footer legal copyrights statement */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {currentYear} Edinho Doces Itapetininga. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
