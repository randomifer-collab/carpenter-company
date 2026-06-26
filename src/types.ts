export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'cocinas' | 'closets' | 'luxury' | 'minimalistas' | 'modernas';
  image: string;
  size: 'small' | 'medium' | 'large';
  description: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  type: 'Estructura' | 'Encimera' | 'Herrajes';
  description: string;
  benefits: string[];
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  duration: string;
  details: string[];
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CalculatorState {
  projectType: 'cocina' | 'closet' | 'walk-in' | 'remodelacion';
  size: 'pequeno' | 'mediano' | 'grande';
  material: 'melamina' | 'mdf-rh' | 'pvc' | 'madera-natural';
  countertop: 'granito' | 'cuarzo' | 'no-incluida';
  accessories: {
    softClose: boolean;
    ledLighting: boolean;
    organizers: boolean;
    premiumHandles: boolean;
  };
  color: 'blanco' | 'gris' | 'madera' | 'negro';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  experience: string;
  socials?: {
    instagram?: string;
    linkedin?: string;
  };
}
