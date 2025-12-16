import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-mustard">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-title text-4xl text-chocolate mb-2">O Que Dizem em Diadema</h2>
          <p className="text-chocolate/80 font-medium">Nossos clientes do Jardim Marilene e região aprovam!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <div key={review.id} className="bg-white p-6 rounded-2xl shadow-lg relative mt-6 md:mt-0">
              <div className="absolute -top-4 left-6 bg-chocolate text-mustard p-2 rounded-full shadow-sm">
                <Quote size={20} />
              </div>
              <div className="flex gap-1 mb-4 pt-4 text-burntOrange">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="font-body text-gray-700 italic mb-6">"{review.text}"</p>
              <div className="border-t border-gray-100 pt-4">
                <p className="font-bold text-chocolate">{review.name}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Google Badge Placeholder */}
        <div className="mt-12 flex justify-center items-center gap-2 bg-white/50 inline-flex mx-auto rounded-full px-6 py-2">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-6 h-6"/>
          <span className="font-bold text-chocolate">4.9 Estrelas no Google</span>
        </div>
      </div>
    </section>
  );
};