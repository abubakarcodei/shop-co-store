export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number; // 0 to 5
  reviewsCount: number;
  image: string;
  thumbnails?: string[];
  category: 't-shirts' | 'shorts' | 'shirts' | 'hoodie' | 'jeans';
  dressStyle: 'casual' | 'formal' | 'party' | 'gym';
  description: string;
  colors: string[];
  colorObjects?: { name: string; hex: string }[];
  sizes: ('XXS' | 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL' | '4XL' | 'Small' | 'Medium' | 'Large' | 'X-Large')[];
  isNewArrival?: boolean;
  isTopSelling?: boolean;
  details?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  verified: boolean;
  comment: string;
  date?: string;
}

export interface DressStyleCategory {
  title: string;
  href: string;
  image: string;
  mobileImage?: string;
  span?: string; // Tailwind grid span
}
