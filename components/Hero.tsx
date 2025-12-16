import React from 'react';
import { Button } from './Button';
import { Tab } from '../types';

interface HeroProps {
  onCtaClick: () => void;
  onConsultationClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick, onConsultationClick }) => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Salon background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <span className="inline-block mb-4 text-sm md:text-base tracking-[0.2em] uppercase font-light text-secondary">
          Révélez votre beauté unique
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
          Le Programme <br/> <span className="text-primary italic">P.H.P</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10 font-light">
          Programme Hyper-Personnalisé. 
          L'alliance parfaite entre l'Intelligence Artificielle et le savoir-faire artisanal pour une chevelure sublimée.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" onClick={onCtaClick}>
            Prendre Rendez-vous
          </Button>
          <Button variant="outline" size="lg" onClick={onConsultationClick}>
            Découvrir le P.H.P (IA)
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};