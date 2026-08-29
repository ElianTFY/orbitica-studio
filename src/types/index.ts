export type ServiceCategory = 'web' | 'automation' | 'ai' | 'software';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  icon: string;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  tags: string[];
  clientSector: string;
  mockupType: 'ecommerce-fashion' | 'ecommerce-delivery' | 'custom-dashboard';
  highlights: { label: string; value: string }[];
}

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  badge: 'EN DESARROLLO' | 'PRÓXIMAMENTE' | 'ACCESO ANTICIPADO';
  tagline: string;
  description: string;
  objective: string;
  targetMarket: string;
  plannedFeatures: string[];
  developmentNotice: string;
  category: string;
}

export interface EarlyAccessFormData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  productInterest: 'pos' | 'loyalty' | 'both';
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceInterest:
    | 'web'
    | 'ecommerce'
    | 'automation'
    | 'ai'
    | 'software'
    | 'other';
  message: string;
}

export interface WhyUsPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}
