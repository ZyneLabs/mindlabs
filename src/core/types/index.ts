export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
  detailedContent?: string;
}

export interface Industry {
  slug: string;
  title: string;
  description: string;
  image: string;
  details: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
}
