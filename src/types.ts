export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  priceEstimate: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface BookingSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
  submittedAt: string;
  status: 'pending' | 'confirmed';
}

