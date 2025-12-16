import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Button } from './Button';
import { WHATSAPP_LINK } from '../constants';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-mustard shadow-md border-b-4 border-chocolate">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="bg-chocolate text-mustard p-2 rounded-lg rotate-3">
             <span className="font-title text-2xl md:text-3xl">Deleciê</span>
          </div>
          <span className="font-title text-chocolate text-2xl hidden sm:block">Burguer</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#hero" className="font-body font-bold text-chocolate hover:text-burntOrange transition-colors">Início</a>
          <a href="#sobre" className="font-body font-bold text-chocolate hover:text-burntOrange transition-colors">A Evolução</a>
          <a href="#menu" className="font-body font-bold text-chocolate hover:text-burntOrange transition-colors">Cardápio</a>
          <a href="#localizacao" className="font-body font-bold text-chocolate hover:text-burntOrange transition-colors">Localização</a>
          
          <Button href={WHATSAPP_LINK} variant="secondary" className="px-6 py-2 text-base">
            <ShoppingBag className="w-5 h-5 mr-2" />
            Pedir Delivery
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-chocolate p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-chocolate absolute w-full left-0 top-full p-4 flex flex-col gap-4 shadow-xl">
          <a href="#hero" onClick={() => setIsMenuOpen(false)} className="text-mustard font-bold text-lg border-b border-mustard/20 pb-2">Início</a>
          <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-mustard font-bold text-lg border-b border-mustard/20 pb-2">A Evolução</a>
          <a href="#menu" onClick={() => setIsMenuOpen(false)} className="text-mustard font-bold text-lg border-b border-mustard/20 pb-2">Cardápio</a>
          <a href="#localizacao" onClick={() => setIsMenuOpen(false)} className="text-mustard font-bold text-lg border-b border-mustard/20 pb-2">Localização</a>
          <Button href={WHATSAPP_LINK} variant="primary" fullWidth onClick={() => setIsMenuOpen(false)}>
            Pedir Agora
          </Button>
        </div>
      )}
    </header>
  );
};