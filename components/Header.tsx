import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { Tab } from '../types';
import { SALON_NAME } from '../constants';

interface HeaderProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Accueil', value: Tab.HOME },
    { label: 'Services & Tarifs', value: Tab.SERVICES },
    { label: 'Galerie', value: Tab.GALLERY },
    { label: 'Programme P.H.P', value: Tab.CONSULTATION },
    { label: 'Contact', value: Tab.CONTACT },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onTabChange(Tab.HOME)}
        >
          <div className={`p-2 rounded-full ${isScrolled ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
            <Scissors size={20} />
          </div>
          <h1 className={`text-xl md:text-2xl font-serif font-bold tracking-tight ${
            isScrolled ? 'text-dark' : 'text-white drop-shadow-md'
          }`}>
            {SALON_NAME}
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => onTabChange(item.value)}
              className={`text-sm font-medium tracking-wide transition-colors uppercase ${
                activeTab === item.value
                  ? 'text-primary underline underline-offset-4'
                  : isScrolled ? 'text-gray-600 hover:text-primary' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button 
             onClick={() => onTabChange(Tab.CONTACT)}
             className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
               isScrolled 
                ? 'bg-primary text-white hover:bg-[#A05D68]' 
                : 'bg-white text-dark hover:bg-gray-100'
             }`}
          >
            Réserver
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-current"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen 
            ? <X className={isScrolled ? 'text-dark' : 'text-white'} /> 
            : <Menu className={isScrolled ? 'text-dark' : 'text-white'} />
          }
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg md:hidden flex flex-col p-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                onTabChange(item.value);
                setIsMobileMenuOpen(false);
              }}
              className={`py-3 text-left font-serif text-lg ${
                activeTab === item.value ? 'text-primary' : 'text-dark'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button 
             onClick={() => {
                onTabChange(Tab.CONTACT);
                setIsMobileMenuOpen(false);
             }}
             className="mt-4 w-full bg-primary text-white py-3 rounded-lg font-medium"
          >
            Réserver maintenant
          </button>
        </div>
      )}
    </header>
  );
};