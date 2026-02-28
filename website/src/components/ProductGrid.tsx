/**
 * Example Product Grid Component
 * Demonstrates how to use the product data utilities
 */

import { getAllProducts, getProductsByCategory } from '@/lib/products';
import type { Product } from '@/types/product';
import Image from 'next/image';

export function ProductGrid() {
  const products = getAllProducts();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex flex-col border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 bg-card"
    >
      {product.images[0] && (
        <div className="relative h-64 w-full bg-muted overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/50 flex items-center justify-center backdrop-blur-[2px]">
              <span className="bg-background text-foreground px-3 py-1 text-sm font-semibold tracking-wider uppercase rounded-sm border shadow-sm">
                Sold Out
              </span>
            </div>
          )}
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1">
            {product.category.replace('-', ' ')}
          </span>
          <h3 className="font-semibold text-lg leading-tight line-clamp-2">{product.name}</h3>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-xl font-bold">{product.price}</span>
          <button
            disabled={!product.inStock}
            className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${product.inStock
                ? 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="sr-only">Add to Cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
}

// Category-specific grid example
export function CapsuleProductsGrid() {
  const capsuleProducts = getProductsByCategory('capsules');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {capsuleProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
