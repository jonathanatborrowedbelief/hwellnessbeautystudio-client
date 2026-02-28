"use client";

import { useCart } from "@/contexts/CartContext";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CartDrawer() {
    const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [checkoutError, setCheckoutError] = useState<string | null>(null);

    // Prevent body scroll when cart is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isCartOpen]);

    const handleCheckout = async () => {
        setIsCheckingOut(true);
        setCheckoutError(null);

        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ items }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create checkout session');
            }

            // Redirect to Stripe Checkout
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL returned');
            }
        } catch (error) {
            console.error('Checkout error:', error);
            setCheckoutError(error instanceof Error ? error.message : 'Failed to initiate checkout');
            setIsCheckingOut(false);
        }
    };

    if (!isCartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Slide-out Drawer */}
            <div className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-background shadow-xl flex flex-col transform transition-transform duration-300 ease-in-out pb-safe">
                {/* Header */}
                <div className="flex items-center justify-between px-6 border-b h-16 shrink-0">
                    <h2 className="text-xl font-heading font-semibold">Your Cart</h2>
                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="rounded-full p-2 hover:bg-muted transition-colors text-muted-foreground"
                    >
                        <X className="h-5 w-5" />
                        <span className="sr-only">Close Cart</span>
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                                <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-medium">Your cart is empty</h3>
                            <p className="text-muted-foreground max-w-[250px]">
                                Looks like you haven&apos;t added anything to your cart yet.
                            </p>
                            <Link
                                href="/shop"
                                onClick={() => setIsCartOpen(false)}
                                className="mt-4 inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <ul className="space-y-6">
                            {items.map((item) => (
                                <li key={item.product.id} className="flex gap-4">
                                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border bg-muted">
                                        <Image
                                            src={item.product.images[0] || '/product-placeholder.jpg'}
                                            alt={item.product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between">
                                        <div className="flex justify-between">
                                            <div>
                                                <h3 className="font-medium line-clamp-2 text-sm">
                                                    {item.product.name}
                                                </h3>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    {item.product.salePrice ? item.product.salePrice : item.product.price}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.product.id)}
                                                className="text-muted-foreground hover:text-destructive transition-colors ml-2"
                                            >
                                                <X className="h-4 w-4" />
                                                <span className="sr-only">Remove</span>
                                            </button>
                                        </div>
                                        <div className="flex items-center mt-2 border rounded-md inline-flex w-fit">
                                            <button
                                                title="Decrease quantity"
                                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                className="p-1 px-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                            >
                                                <Minus className="h-3 w-3" />
                                            </button>
                                            <span className="px-2 text-sm font-medium w-8 text-center tabular-nums">
                                                {item.quantity}
                                            </span>
                                            <button
                                                title="Increase quantity"
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                className="p-1 px-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                            >
                                                <Plus className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Footer / Subtotal */}
                {items.length > 0 && (
                    <div className="shrink-0 border-t bg-background p-6">
                        <div className="flex items-center justify-between font-medium">
                            <span className="text-base text-muted-foreground">Subtotal</span>
                            <span className="text-lg font-bold">${cartTotal.toFixed(2)}</span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground mb-4">
                            Taxes and shipping calculated at checkout.
                        </p>
                        {checkoutError && (
                            <div className="mb-3 p-3 rounded-md bg-destructive/10 text-destructive text-sm">
                                {checkoutError}
                            </div>
                        )}
                        <button
                            onClick={handleCheckout}
                            disabled={isCheckingOut}
                            className="w-full h-12 inline-flex items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        >
                            {isCheckingOut ? 'Redirecting to Stripe...' : 'Checkout with Stripe'}
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
