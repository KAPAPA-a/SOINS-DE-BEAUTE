import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { AIConsultant } from './components/AIConsultant';
import { Contact } from './components/Contact';
import { Tab } from './types';

function App() {
  // Simple state to track active tab, though this is a single page scroll app essentially
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    switch (tab) {
      case Tab.HOME:
        scrollToSection('home');
        break;
      case Tab.SERVICES:
        scrollToSection('services');
        break;
      case Tab.GALLERY:
        scrollToSection('gallery');
        break;
      case Tab.CONSULTATION:
        scrollToSection('consultation');
        break;
      case Tab.CONTACT:
        scrollToSection('contact');
        break;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-dark overflow-x-hidden selection:bg-primary selection:text-white">
      <Header activeTab={activeTab} onTabChange={handleTabChange} />
      
      <main>
        <div id="home">
          <Hero 
            onCtaClick={() => handleTabChange(Tab.CONTACT)} 
            onConsultationClick={() => handleTabChange(Tab.CONSULTATION)} 
          />
        </div>

        <div id="services">
          <Services />
        </div>

        <div id="gallery">
          <Gallery />
        </div>

        {/* Feature Section: Reviews / Atmosphere (Optional placeholder for brevity, using simple separator) */}
        <div className="py-16 bg-primary text-white text-center">
          <div className="container mx-auto px-4">
             <h2 className="text-3xl font-serif italic mb-6">"La beauté commence au moment où vous décidez d'être vous-même."</h2>
             <p className="font-light text-white/80">— Coco Chanel</p>
          </div>
        </div>

        <div id="consultation">
          <AIConsultant />
        </div>
      </main>

      <div id="contact">
        <Contact />
      </div>
    </div>
  );
}

export default App;