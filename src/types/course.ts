export interface CourseModule {
  id: string;
  number: string;
  title: string;
  summary: string;
  keyTopics: string[];
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  roleOrContext: string;
  quote: string;
  verifiedResult?: string;
  photoUrl?: string;
}

export interface CourseOfferConfig {
  courseName: string;
  shortDescription: string;
  priceDisplay: string;
  paymentNote: string;
  accessConditions: string;
  guaranteeText: string;
  benefits: string[];
  checkoutUrl: string;
  memberAreaUrl: string;
  supportEmail: string;
  testimonials: TestimonialItem[];
}

export type ActiveModal =
  | null
  | 'checkout'
  | 'admin'
  | 'support'
  | 'terms'
  | 'privacy'
  | 'members'
  | 'presentation';
