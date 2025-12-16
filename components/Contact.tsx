import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { SALON_ADDRESS, SALON_EMAIL, SALON_PHONE } from '../constants';
import { Button } from './Button';

export const Contact: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6 text-white">L'Atelier d'Élégance</h2>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Plus qu'un salon, une expérience de beauté sur mesure. Nous révélons votre personnalité à travers votre style.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-primary">Horaires d'Ouverture</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex justify-between">
                <span>Mardi - Vendredi</span>
                <span>09:30 - 19:30</span>
              </li>
              <li className="flex justify-between">
                <span>Samedi</span>
                <span>09:00 - 18:00</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Dimanche - Lundi</span>
                <span>Fermé</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
             <h3 className="text-lg font-serif font-semibold mb-6 text-primary">Nous Contacter</h3>
             <ul className="space-y-4 text-sm text-gray-300">
               <li className="flex items-start gap-3">
                 <MapPin size={18} className="text-primary mt-0.5" />
                 <span>{SALON_ADDRESS}</span>
               </li>
               <li className="flex items-center gap-3">
                 <Phone size={18} className="text-primary" />
                 <span>{SALON_PHONE}</span>
               </li>
               <li className="flex items-center gap-3">
                 <Mail size={18} className="text-primary" />
                 <span>{SALON_EMAIL}</span>
               </li>
             </ul>
          </div>

          {/* Quick Booking */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-primary">Rendez-vous</h3>
            <p className="text-gray-400 text-sm mb-4">
              Réservez votre moment de détente dès maintenant.
            </p>
            <Button variant="primary" className="w-full">
              Réserver en ligne
            </Button>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2024 L'Atelier d'Élégance. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Politique de Confidentialité</a>
            <a href="#" className="hover:text-white">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
};