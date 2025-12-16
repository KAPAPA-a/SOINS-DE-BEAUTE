export interface ServiceItem {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Tab {
  HOME = 'HOME',
  SERVICES = 'SERVICES',
  GALLERY = 'GALLERY',
  CONSULTATION = 'CONSULTATION',
  CONTACT = 'CONTACT'
}