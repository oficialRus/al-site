export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  badge?: 'hit' | 'new' | 'sale';
  description: string;
  shortDescription: string;
  images: string[];
  material: string;
  dimensions: string;
  inStock: boolean;
  options?: {
    label: string;
    values: string[];
  }[];
  tags: string[];
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  date: string;
  productName?: string;
}

export interface PackagingOption {
  id: string;
  name: string;
  description: string;
  price: number | null;
  included: boolean;
}

export type Category = 'all' | 'gifts' | 'new' | 'base' | 'pendants' | 'sets' | 'premium';

export interface NavItem {
  label: string;
  href: string;
}

