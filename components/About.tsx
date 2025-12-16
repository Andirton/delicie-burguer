import React from 'react';
import { Truck, Store, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border-t-8 border-mustard">
          <div className="text-center mb-10">
            <h2 className="font-title text-4xl md:text-5xl text-chocolate mb-4">De Food Truck para Loja Fixa</h2>
            <div className="w-24 h-1 bg-burntOrange mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="font-body text-gray-700 text-lg space-y-4 leading-relaxed">
              <p>
                A história do <strong>Deleciê Burguer</strong> começou nas ruas de Diadema, onde nosso truck conquistou corações (e estômagos!) com o cheirinho inconfundível de carne na chapa.
              </p>
              <p>
                Depois de milhares de burgers vendidos e muitos pedidos dos nossos clientes fiéis, realizamos o grande sonho: <strong>nossa loja fixa no Jardim Marilene!</strong>
              </p>
              <p>
                Agora, você pode curtir o mesmo sabor artesanal que ama, mas com muito mais conforto, mesas para reunir a galera e um ambiente pensado para te acolher. Mantivemos a essência de rua, mas elevamos a experiência. Venha celebrar essa conquista com a gente!
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="bg-mustard/20 p-6 rounded-xl flex items-center gap-4 hover:bg-mustard/30 transition-colors">
                <div className="bg-chocolate p-3 rounded-full text-mustard">
                  <Truck size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-chocolate text-lg">A Origem</h3>
                  <p className="text-sm text-chocolate/80">Nascido na rua, temperado com paixão.</p>
                </div>
              </div>
              
              <div className="bg-mustard/20 p-6 rounded-xl flex items-center gap-4 hover:bg-mustard/30 transition-colors">
                <div className="bg-chocolate p-3 rounded-full text-mustard">
                  <Store size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-chocolate text-lg">O Novo Espaço</h3>
                  <p className="text-sm text-chocolate/80">Av. Alberto Jafet, 767 - Conforto total.</p>
                </div>
              </div>

              <div className="bg-mustard/20 p-6 rounded-xl flex items-center gap-4 hover:bg-mustard/30 transition-colors">
                <div className="bg-chocolate p-3 rounded-full text-mustard">
                  <Heart size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-chocolate text-lg">Mesmo Amor</h3>
                  <p className="text-sm text-chocolate/80">A receita do sucesso continua a mesma.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};