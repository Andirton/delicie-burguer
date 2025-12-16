import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-chocolate text-mustard py-12 border-t-8 border-mustard">
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        
        <div className="mb-6 rotate-3">
          <span className="font-title text-4xl">Deleciê Burguer</span>
        </div>

        <p className="font-body text-cream/80 max-w-md mb-8">
          O sabor autêntico de Diadema. Feito com paixão, servido com carinho. Do truck para o mundo!
        </p>

        <div className="flex gap-6 mb-8">
          <a href="#" className="bg-cream/10 p-3 rounded-full hover:bg-mustard hover:text-chocolate transition-all duration-300">
            <Instagram size={24} />
            <span className="sr-only">Instagram</span>
          </a>
          <a href="#" className="bg-cream/10 p-3 rounded-full hover:bg-mustard hover:text-chocolate transition-all duration-300">
            <Facebook size={24} />
            <span className="sr-only">Facebook</span>
          </a>
        </div>

        <div className="border-t border-mustard/20 w-full max-w-xs mb-8"></div>

        <p className="text-sm text-cream/60">
          &copy; {new Date().getFullYear()} Deleciê Burguer. Todos os direitos reservados.
        </p>
        <p className="text-xs text-cream/40 mt-2">
          Orgulhosamente localizado em Jardim Marilene, Diadema - SP.
        </p>
      </div>
    </footer>
  );
};