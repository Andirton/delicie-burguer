import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { Button } from './Button';
import { MAPS_LINK, WHATSAPP_LINK } from '../constants';

export const Location: React.FC = () => {
  return (
    <section id="localizacao" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl overflow-hidden shadow-xl">
          
          {/* Info Side */}
          <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
            <h2 className="font-title text-4xl text-chocolate mb-8">Venha nos Visitar</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-mustard/20 p-3 rounded-full text-chocolate shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-chocolate text-xl mb-1">Endereço</h3>
                  <p className="text-gray-600 text-lg">
                    Avenida Alberto Jafet, 767<br/>
                    Jardim Marilene - Diadema/SP
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-mustard/20 p-3 rounded-full text-chocolate shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-chocolate text-xl mb-1">Horário de Funcionamento</h3>
                  <p className="text-gray-600 text-lg">
                    Terça a Domingo<br/>
                    Das 18:00 às 23:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-mustard/20 p-3 rounded-full text-chocolate shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-chocolate text-xl mb-1">Contato</h3>
                  <p className="text-gray-600 text-lg">
                    Delivery via WhatsApp e iFood
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button href={MAPS_LINK} variant="secondary" className="flex-1">
                <Navigation className="w-5 h-5 mr-2" />
                Traçar Rota
              </Button>
              <Button href={WHATSAPP_LINK} variant="outline" className="flex-1">
                Chamar no Zap
              </Button>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-96 md:h-auto min-h-[400px] bg-gray-200 relative">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.2847290533555!2d-46.607489!3d-23.701389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce4460f9911e3b%3A0x6b8f3d8f8f8f8f8f!2sAv.%20Alberto%20Jafet%2C%20767%20-%20Jardim%20Marilene%2C%20Diadema%20-%20SP%2C%2009960-000!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Mapa da localização Deleciê Burguer em Diadema"
               className="absolute inset-0 w-full h-full"
             ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};