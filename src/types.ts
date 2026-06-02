export interface Theme {
  id: string;
  name: string;
  description: string;
  background: string; // Tailwind class
  cardBg: string; // Tailwind class
  primary: string; // text/bg helper
  secondary: string;
  accent: string;
  textHeading: string;
  textBody: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface Competency {
  title: string;
  description: string;
  statueType: 'sculpture-puzzle' | 'sculpture-bulb' | 'sculpture-glasses' | 'sculpture-mask' | 'sculpture-laser' | 'sculpture-drip';
}

export interface AreaSpecialization {
  id: string;
  title: string;
  description: string;
  subservices?: string[];
  illustrationType: string;
}

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  category: string;
  metrics: { label: string; value: string }[];
  description: string;
  color: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  brands: string[]; // logo placeholder text
}

export interface SocialMediaPost {
  id: string;
  brand: string;
  imageSeed: string;
  likes: string;
  comments: string;
  title: string;
  tag: string;
  imageUrl?: string;
}
