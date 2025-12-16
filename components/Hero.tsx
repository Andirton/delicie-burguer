import React from 'react';
import { Utensils, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { WHATSAPP_LINK } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative bg-mustard pt-12 pb-20 md:py-32 overflow-hidden">
      {/* Background Pattern Element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-300 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="text-center md:text-left space-y-6">
          
          <h1 className="font-title text-5xl md:text-7xl text-chocolate leading-tight drop-shadow-sm">
            O Melhor Hamburguer Artesanal de Diadema
          </h1>

          <div className="inline-block bg-chocolate/10 px-4 py-1 rounded-full border border-chocolate/20">
            <span className="font-bold text-chocolate text-sm tracking-wide uppercase">📍 Jardim Marilene, Diadema - SP</span>
          </div>
          
          <p className="font-body text-chocolate/80 text-lg md:text-xl font-medium max-w-lg mx-auto md:mx-0">
            Do truck para a loja fixa! Sabor autêntico, ingredientes frescos e aquele molho secreto que você só encontra aqui.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <Button href={WHATSAPP_LINK} variant="primary">
              <Utensils className="w-5 h-5 mr-2" />
              Matar a Fome Agora
            </Button>
            <Button href="#menu" variant="outline">
              Ver Cardápio <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative group">
          <div className="absolute inset-0 bg-black rounded-full blur-2xl opacity-20 scale-90 translate-y-8 group-hover:opacity-30 transition-opacity"></div>
          <img 
            src="https://picsum.photos/id/835/800/800" 
            alt="Hamburguer artesanal suculento com queijo derretendo em Diadema"
            className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white"
          />
          {/* Badge */}
          <div className="absolute -top-4 -right-4 md:right-8 bg-burntOrange text-white rounded-full p-4 w-24 h-24 flex items-center justify-center shadow-lg animate-bounce duration-[3000ms]">
            <span className="text-center font-title text-lg leading-tight">Novo<br/>Ponto!</span>
          </div>
        </div>
      </div>
    </section>
  );
};