/**
 * Product type definitions for H Wellness Beauty Studio
 */

export type ProductCategory =
  | 'skin-care'
  | 'fajas'
  | 'capsules'
  | 'tea'
  | 'coffee'
  | 'combo-kits'
  | 'supplements'
  | 'skincare';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: string;
  salePrice?: string; // Optional - not all products have sale pricing
  description: string;
  shortDescription: string;
  images: string[];
  category: ProductCategory;
  tags: string[];
  inStock: boolean;
  features: string[];
  ingredients: string[];
}

export interface ProductsData {
  products: Product[];
  categories: string[];
  totalProducts: number;
}
