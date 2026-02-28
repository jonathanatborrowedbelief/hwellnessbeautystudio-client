import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export interface Product {
    id: string;
    slug: string;
    name: string;
    price: string;
    salePrice?: string;
    shortDescription?: string;
    images: string[];
    category: string;
    inStock: boolean;
}

export function ProductCard({ product }: { product: Product }) {
    const primaryImage = product.images?.[0] || "/placeholder.jpg";

    return (
        <div className="group relative flex flex-col bg-card rounded-lg border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            {/* Image Container */}
            <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-muted">
                <Image
                    src={primaryImage}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                />
                {!product.inStock && (
                    <div className="absolute top-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                        SOLD OUT
                    </div>
                )}
            </Link>

            {/* Content Container */}
            <div className="flex flex-col flex-1 p-4 space-y-2">
                <div className="flex justify-between items-start gap-2">
                    <Link href={`/product/${product.slug}`} className="flex-1">
                        <h3 className="font-heading font-semibold text-foreground line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                            {product.name}
                        </h3>
                    </Link>
                    <div className="flex flex-col items-end">
                        <span className="font-sans font-bold text-foreground">
                            {product.price}
                        </span>
                        {product.salePrice && (
                            <span className="text-xs text-muted-foreground line-through">
                                {product.salePrice}
                            </span>
                        )}
                    </div>
                </div>

                {product.category && (
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {product.category}
                    </span>
                )}

                <div className="mt-auto pt-4">
                    <button
                        disabled={!product.inStock}
                        className="w-full flex items-center justify-center gap-2 bg-primary text-white hover:bg-primary-hover disabled:bg-muted disabled:text-muted-foreground py-2.5 rounded-md font-medium transition-colors text-sm"
                    >
                        <ShoppingCart size={16} />
                        {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </button>
                </div>
            </div>
        </div>
    );
}
