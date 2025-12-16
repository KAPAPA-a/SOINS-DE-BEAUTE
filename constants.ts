import { ServiceCategory, Review } from './types';

export const SALON_NAME = "L'Atelier d'Élégance";
export const SALON_ADDRESS = "15 Avenue des Champs-Élysées, 75008 Paris";
export const SALON_PHONE = "+33 1 23 45 67 89";
export const SALON_EMAIL = "contact@atelierdelegance.fr";

export const SERVICES_DATA: ServiceCategory[] = [
  {
    title: "Signature Exclusif",
    items: [
      { name: "Le Programme P.H.P", description: "Programme Hyper-Personnalisé : Diagnostic IA + Soin Moléculaire + Coupe Architecture", price: "110€", duration: "90 min" },
    ]
  },
  {
    title: "Coupe & Coiffage",
    items: [
      { name: "Coupe Création", description: "Shampoing, coupe sur mesure, brushing", price: "55€", duration: "60 min" },
      { name: "Brushing Signature", description: "Shampoing traitant, brushing volume ou lisse", price: "35€", duration: "45 min" },
      { name: "Coupe Pointes & Entretien", description: "Rafraîchissement de la coupe existante", price: "40€", duration: "45 min" },
    ]
  },
  {
    title: "Coloration & Technique",
    items: [
      { name: "Balayage Lumière", description: "Éclaircissement naturel effet soleil", price: "85€ - 120€", duration: "120 min" },
      { name: "Coloration Complète", description: "Couverture 100% cheveux blancs, brillance", price: "70€", duration: "90 min" },
      { name: "Ombré Hair", description: "Dégradé de couleur subtil et tendance", price: "95€ - 140€", duration: "150 min" },
      { name: "Gloss / Patine", description: "Ravive l'éclat et neutralise les reflets", price: "30€", duration: "30 min" },
    ]
  },
  {
    title: "Soins Profonds",
    items: [
      { name: "Soin Tokio Inkarami", description: "Réparation profonde à la kératine", price: "90€", duration: "60 min" },
      { name: "Rituel Détente", description: "Massage crânien et masque hydratant", price: "25€", duration: "20 min" },
    ]
  }
];

export const REVIEWS_DATA: Review[] = [
  { id: 1, author: "Sophie Martin", rating: 5, text: "J'ai testé le Programme P.H.P, c'est bluffant ! L'IA a parfaitement ciblé mes besoins et le soin sur-mesure a sauvé mes cheveux.", date: "Il y a 2 jours" },
  { id: 2, author: "Camille Dubois", rating: 5, text: "J'ai adoré ma coupe. L'ambiance du salon est très relaxante et chic. Merci à toute l'équipe.", date: "Il y a 1 semaine" },
  { id: 3, author: "Léa Bernard", rating: 4, text: "Très bon service, un peu d'attente mais le résultat en valait la peine. Les produits utilisés sentent divinement bon.", date: "Il y a 3 semaines" },
];