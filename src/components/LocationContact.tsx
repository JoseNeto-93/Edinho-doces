import { MapPin, Phone, Clock, MessageSquare, Compass } from 'lucide-react';
import { INSTITUTIONAL_INFO } from '../data';

export default function LocationContact() {
  const { name, address, neighborhood, city, state, zip, phone, whatsappLink, openingHours, mapsUrl } = INSTITUTIONAL_INFO;

  // LocalBusiness Schema JSON-LD Markup
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "CandyStore",
    "name": name,
    "image": "https://ais-dev-rn5c2lq7vrl5x5afnn3led-265436304754.us-east1.run.app/src/assets/images/edinho_doces_hero_1781526226456.jpg",
    "@id": "https://wa.me/5515991733957#localbusiness",
    "url": "https://wa.me/5515991733957",
    "telephone": "+55-15-99173-3957",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": address,
      "addressLocality": city,
      "addressRegion": state,
      "postalCode": zip,
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -23.590299,
      "longitude": -48.053835
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "13:00"
      }
    ],
    "sameAs": [
      "https://instagram.com",
      "https://facebook.com"
    ]
  };

  return (
    <section id="localizacao" className="py-24 bg-[#0A0909] relative overflow-hidden">
      {/* JSON-LD Schema injection */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} 
      />

      {/* Background radial accent */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brand-red/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-yellow uppercase font-mono text-xs tracking-widest font-bold block mb-2">
            ONDE ESTAMOS E CONTATO
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Venha Nos <span className="text-brand-red">Visitar</span>
          </h2>
          <p className="text-stone-400 text-sm mt-2">
            Localizados na principal via comercial do Centro de Itapetininga, com facilidade de parada de carros e retirada rápida.
          </p>
        </div>

        {/* Content Split Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="contato">
          
          {/* Form and info details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Information Cards Stack */}
            <div className="space-y-4">
              
              {/* Address card */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/15 text-brand-red flex-shrink-0 flex items-center justify-center border border-brand-red/20 shadow-md">
                  <MapPin size={22} className="text-brand-red" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-white text-md">
                    Endereço Completo
                  </h4>
                  <p className="text-stone-300 text-sm mt-1">
                    {address} - {neighborhood}
                  </p>
                  <p className="text-stone-400 text-xs mt-0.5">
                    {city} - {state} • CEP {zip}
                  </p>
                </div>
              </div>

              {/* Phone WhatsApp card */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-yellow/15 text-brand-yellow-dark flex-shrink-0 flex items-center justify-center border border-brand-yellow/20 shadow-md">
                  <Phone size={22} className="text-brand-yellow" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-white text-md">
                    Telefone & WhatsApp
                  </h4>
                  <p className="text-stone-300 text-sm mt-1 font-semibold">
                    {phone}
                  </p>
                  <p className="text-stone-400 text-xs mt-0.5">
                    Atendimento imediato em horário comercial
                  </p>
                </div>
              </div>

              {/* Opening Hours card */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex-shrink-0 flex items-center justify-center border border-emerald-500/20 shadow-md">
                  <Clock size={22} className="text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-white text-md">
                    Horário de Funcionamento
                  </h4>
                  <div className="mt-2 space-y-1">
                    {openingHours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-xs gap-4 text-stone-300">
                        <span className="font-semibold text-stone-400">{h.days}:</span>
                        <span>{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Micro Interaction WhatsApp Contact CTA Box */}
            <div className="glass-panel p-6 rounded-2xl border border-brand-yellow/25 bg-gradient-to-br from-stone-900 via-amber-950/20 to-stone-950 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-brand-yellow font-bold font-mono">Orçamento Grátis</span>
                <h4 className="font-display font-black text-white text-lg mt-1">Quer adiantar sua lista?</h4>
                <p className="text-stone-400 text-xs mt-1.5 leading-relaxed">
                  Envie sua lista de produtos ou tema de festa pelo WhatsApp. Calculamos a quantidade exata para você sem compromisso!
                </p>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                id="btn-location-whatsapp"
                className="inline-flex items-center justify-center gap-2 mt-5 py-3.5 px-5 bg-linear-to-r from-brand-yellow to-amber-500 hover:from-amber-500 hover:to-brand-yellow text-brand-dark rounded-xl font-bold text-sm shadow-lg shadow-brand-yellow/15 cursor-pointer transform hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <MessageSquare size={16} />
                Enviar Lista por WhatsApp
              </a>
            </div>
          </div>

          {/* Map display */}
          <div className="lg:col-span-7 h-[420px] lg:h-auto min-h-[380px] rounded-2.5xl overflow-hidden shadow-2xl border border-white/5 relative bg-stone-900 group">
            <iframe
              src={mapsUrl}
              className="w-full h-full filter invert-[90%] hue-rotate-180 brightness-[110%] contrast-[95%] opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Edinho Doces no Google Maps"
            ></iframe>
            
            {/* Overlay Navigation Hint */}
            <div className="absolute top-4 left-4 pointer-events-none glass-panel px-3.5 py-2 rounded-xl flex items-center gap-2 border border-white/10 shadow-lg text-xs font-semibold text-stone-200">
              <Compass size={14} className="text-brand-yellow animate-spin" style={{ animationDuration: '6s' }} />
              <span>Coração do Centro de Itapetininga</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
