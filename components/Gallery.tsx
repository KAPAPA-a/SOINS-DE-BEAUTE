import React from 'react';
import { Instagram } from 'lucide-react';

export const Gallery: React.FC = () => {
  // Using picsum seeds to get consistent random images
  const images = [
    { src: "https://picsum.photos/seed/hair1/800/800", alt: "Coupe courte moderne" },
    { src: "https://picsum.photos/seed/hair2/800/600", alt: "Coloration blonde polaire" },
    { src: "https://picsum.photos/seed/hair3/600/800", alt: "Chignon de mariage" },
    { src: "https://picsum.photos/seed/hair4/800/800", alt: "Soins profonds" },
    { src: "https://picsum.photos/seed/hair5/800/600", alt: "Coupe longue dégradée" },
    { src: "https://picsum.photos/seed/hair6/600/800", alt: "Ombré hair naturel" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">Inspirations</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
          >
            <Instagram size={20} />
            <span>Suivez-nous sur Instagram</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px]">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`relative group overflow-hidden rounded-lg cursor-pointer ${
                idx === 2 || idx === 5 ? 'md:row-span-2 h-full' : 'h-full'
              }`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white font-serif text-xl tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};