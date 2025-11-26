export enum PageState {
  LANDING = 'LANDING',
  THANK_YOU = 'THANK_YOU',
  ADMIN_EMAILS = 'ADMIN_EMAILS'
}

export interface Lead {
  name: string;
  email: string;
  gdprConsent: boolean;
}

export interface TestimonialData {
  id: number;
  name: string;
  location: string;
  quote: string;
  image: string;
}

export interface Destination {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
}

export interface EmailTemplate {
  subject: string;
  stage: string;
  body: string;
}