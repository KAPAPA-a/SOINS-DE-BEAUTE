import React from 'react';
import { SERVICES_DATA } from '../constants';

export const Services: React.FC = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">Nos Prestations</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Découvrez notre carte de soins et de techniques, réalisée par des experts passionnés utilisant les meilleurs produits.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((category, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="text-2xl font-serif text-dark mb-6 pb-4 border-b border-gray-100">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, i) => (
                  <div key={i} className="flex flex-col">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="font-medium text-dark text-lg">{item.name}</span>
                      <span className="font-serif text-primary font-bold">{item.price}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{item.description}</span>
                      <span className="bg-gray-50 px-2 py-1 rounded text-xs ml-2 whitespace-nowrap">{item.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-sm text-gray-500 italic">
                * Les prix peuvent varier selon la longueur et l'épaisseur des cheveux. Devis personnalisé gratuit sur place.
            </p>
        </div>
      </div>
    </section>
  );
};