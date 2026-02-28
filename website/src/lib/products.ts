/**
 * Product data utilities for H Wellness Beauty Studio
 * Provides helper functions for accessing and filtering product data
 */

import productsDataRaw from '@/data/products.json';
import type { Product, ProductCategory, ProductsData } from '@/types/product';

// Type assertion for imported JSON data
const productsData = productsDataRaw as ProductsData;

/**
 * Get all products
 */
export function getAllProducts(): Product[] {
  return productsData.products;
}

/**
 * Get products by category
 */
export function getProductsByCategory(category: ProductCategory): Product[] {
  return productsData.products.filter(
    (product) => product.category === category
  );
}

/**
 * Get a single product by slug
 */
export function getProductBySlug(slug: string): Product | undefined {
  return productsData.products.find((product) => product.slug === slug);
}

/**
 * Get a single product by ID
 */
export function getProductById(id: string): Product | undefined {
  return productsData.products.find((product) => product.id === id);
}

/**
 * Get all unique categories
 */
export function getAllCategories(): ProductCategory[] {
  const categories = new Set(
    productsData.products.map((product) => product.category)
  );
  return Array.from(categories) as ProductCategory[];
}

/**
 * Get products that are in stock
 */
export function getInStockProducts(): Product[] {
  return productsData.products.filter((product) => product.inStock);
}

/**
 * Get products by tag
 */
export function getProductsByTag(tag: string): Product[] {
  return productsData.products.filter((product) =>
    product.tags.includes(tag.toLowerCase())
  );
}

/**
 * Get all unique tags
 */
export function getAllTags(): string[] {
  const tags = new Set(
    productsData.products.flatMap((product) => product.tags)
  );
  return Array.from(tags);
}

/**
 * Get featured products (first N products)
 */
export function getFeaturedProducts(count: number = 4): Product[] {
  return productsData.products.slice(0, count);
}
