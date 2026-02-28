import { getProductBySlug } from '@/lib/products';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, Check, AlertCircle } from 'lucide-react';
import { AddToCartButton } from '@/components/ui/AddToCartButton';

export default async function ProductPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const product = getProductBySlug(params.slug);

    if (!product) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-12 md:px-6">
            <Link
                href="/shop"
                className="mb-8 inline-flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Back to Shop
            </Link>

            <div className="grid gap-12 lg:grid-cols-2">
                {/* Product Images */}
                <div className="space-y-4">
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-muted border">
                        {product.images[0] ? (
                            <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                className="object-cover object-center"
                                priority
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center bg-secondary text-muted-foreground">
                                No Image Available
                            </div>
                        )}
                    </div>
                    {/* Thumbnails placeholder for if multiple images exist */}
                    {product.images.length > 1 && (
                        <div className="flex gap-4 overflow-auto pb-2">
                            {product.images.map((img, i) => (
                                <div key={i} className="relative h-24 w-24 flex-shrink-0 cursor-pointer overflow-hidden rounded-md border bg-muted">
                                    <Image src={img} alt={`${product.name} thumbnail ${i + 1}`} fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>

                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-3xl font-bold tracking-tight">{product.price}</p>
                        <div className="flex items-center space-x-2">
                            {product.inStock ? (
                                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                    <Check className="mr-1 h-3 w-3" />
                                    In Stock
                                </span>
                            ) : (
                                <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900/30 dark:text-red-400">
                                    <AlertCircle className="mr-1 h-3 w-3" />
                                    Out of Stock
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="mt-8">
                        <h3 className="text-sm font-medium text-muted-foreground mb-2">Description</h3>
                        <p className="text-base text-card-foreground/90 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    <div className="mt-10 mb-8 border-t pt-8">
                        <AddToCartButton product={product} />
                        <p className="mt-4 text-center text-xs text-muted-foreground">
                            Secure checkout. Free shipping on orders over $50.
                        </p>
                    </div>

                    {/* Tags */}
                    {product.tags && product.tags.length > 0 && (
                        <div className="mt-auto pt-8 flex items-center gap-2">
                            <span className="text-sm text-muted-foreground font-medium">Tags:</span>
                            <div className="flex flex-wrap gap-2">
                                {product.tags.map(tag => (
                                    <Link href={`/shop?category=${product.category}`} key={tag} className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-secondary">
                                        {tag}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
