import React from 'react';
import { MENU_ITEMS } from '../constants';
import { Button } from './Button';
import { WHATSAPP_LINK } from '../constants';
import { Star } from 'lucide-react';

export const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-20 bg-chocolate text-cream relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-mustard font-bold tracking-widest uppercase text-sm">Nossos Favoritos</span>
          <h2 className="font-title text-4xl md:text-5xl text-white mt-2">Destaques do Cardápio</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="bg-cream text-gray-800 rounded-2xl overflow-hidden shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.imageAlt} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {item.isPopular && (
                  <div className="absolute top-4 right-4 bg-mustard text-chocolate font-bold px-3 py-1 rounded-full text-xs shadow-md flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Mais Pedido
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-title text-2xl text-chocolate">{item.name}</h3>
                  <span className="font-bold text-burntOrange text-xl bg-orange-100 px-2 py-1 rounded-md">{item.price}</span>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {item.description}
                </p>
                <Button href={WHATSAPP_LINK} variant="primary" fullWidth className="text-sm py-2">
                  Eu Quero Esse!
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href={WHATSAPP_LINK} variant="outline" className="border-mustard text-mustard hover:bg-mustard hover:text-chocolate">
            Ver Cardápio Completo no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};