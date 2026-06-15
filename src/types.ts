export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  priceTag?: string;
  badge?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  image: string;
  description: string;
}

export interface Differential {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'store' | 'sweets' | 'party' | 'packaging';
  categoryLabel: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
}

export interface CounterStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
