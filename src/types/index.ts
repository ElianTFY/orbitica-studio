export type ServiceCategory =
  | 'web'
  | 'ecommerce'
  | 'systems'
  | 'pos'
  | 'loyalty'
  | 'automation';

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
  statusBadge?: string;
  isProprietary?: boolean;
  liveUrl?: string;
  mockupType: 'ecommerce-fashion' | 'ecommerce-delivery' | 'pos-system' | 'loyalty-platform';
  highlights: { label: string; value: string }[];
}

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  badge: string;
  category: string;
  tagline: string;
  description: string;
  objective: string;
  targetMarket: string;
  developmentNotice: string;
  plannedFeatures: string[];
}

export interface TrustIndicator {
  id: string;
  title: string;
  description: string;
  icon: string;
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
  company?: string;
  email: string;
  phone?: string;
  projectType:
    | 'web'
    | 'ecommerce'
    | 'systems'
    | 'pos'
    | 'loyalty'
    | 'automation'
    | 'other';
  budget?: string;
  message: string;
  consent: boolean;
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
