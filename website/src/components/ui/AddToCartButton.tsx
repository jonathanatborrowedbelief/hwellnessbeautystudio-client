"use client";

import { useCart } from "@/contexts/CartContext";
import { Product } from "@/types/product";
import { ShoppingCart } from "lucide-react";

export function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <button
            onClick={() => addToCart(product, 1)}
            disabled={!product.inStock}
            className={`inline-flex w-full items-center justify-center rounded-md px-8 py-4 text-base font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring gap-2 ${product.inStock
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
        >
            <ShoppingCart className="h-5 w-5" />
            {product.inStock ? 'Add to Cart' : 'Currently Unavailable'}
        </button>
    );
}
