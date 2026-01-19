
export enum PageState {
  HOME = 'HOME',
  ZAYTECH = 'ZAYTECH',
  FOODS = 'FOODS',
  TRAVELS = 'TRAVELS',
  CORPORATE = 'CORPORATE'
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
}

export interface Lead {
  name: string;
  email: string;
  interest: string;
  message?: string;
}

// Fix: Added missing EmailTemplate interface used in components/EmailTemplates.tsx
export interface EmailTemplate {
  stage: string;
  subject: string;
  body: string;
}

export const ZAYTECH_PACKAGES: ServicePackage[] = [
  {
    id: 'it-basic',
    name: 'Cyber Essentials Starter',
    price: '£299',
    description: 'Entry-level compliance for small diaspora businesses.',
    features: ['GDPR Audit', 'Firewall Config', 'Secure Configuration', 'Basic Support']
  },
  {
    id: 'it-pro',
    name: 'Compliance Pro',
    price: '£749',
    description: 'Full certification support and managed IT security.',
    features: ['Vulnerability Scan', 'Policy Creation', 'Staff Training', '24/7 Monitoring']
  }
];

export const FOODS_PACKAGES: ServicePackage[] = [
  {
    id: 'food-box-s',
    name: 'Halal Family Box (S)',
    price: '£45/mo',
    description: 'Essential premium cuts for a small family.',
    features: ['Weekly Delivery', 'Premium Beef & Chicken', 'Recipe Cards', 'Free Shipping']
  },
  {
    id: 'food-box-l',
    name: 'Festive Mega Pack',
    price: '£120/box',
    description: 'Complete catering for community gatherings.',
    features: ['Custom Selection', 'Next Day Delivery', 'Halal Certified', 'Bulk Savings']
  }
];
