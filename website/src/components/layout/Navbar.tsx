"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { CartDrawer } from "@/components/ui/CartDrawer";

export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();
    const { itemCount, setIsCartOpen } = useCart();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/shop?q=${encodeURIComponent(searchQuery)}`);
            setIsMobileMenuOpen(false);
            setSearchQuery("");
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
                <Link href="/" className="flex items-center space-x-2">
                    <div className="relative h-10 w-10 flex items-center justify-center overflow-hidden mix-blend-multiply dark:mix-blend-normal dark:bg-white dark:rounded-md">
                        <Image
                            src="/logo.jpg"
                            alt="H Wellness Studio Logo"
                            width={40}
                            height={40}
                            className="object-cover"
                            priority
                        />
                    </div>
                </Link>
                <div className="flex flex-1 items-center justify-end space-x-6 md:space-x-8">
                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        <Link href="/about" className="transition-colors hover:text-primary text-muted-foreground">
                            About Us
                        </Link>
                        <Link href="/shop?category=fajas" className="transition-colors hover:text-primary text-muted-foreground">
                            Fajas
                        </Link>
                        <Link href="/shop?category=skin-care" className="transition-colors hover:text-primary text-muted-foreground">
                            Skin Care
                        </Link>
                        <Link href="/shop?category=supplements" className="transition-colors hover:text-primary text-muted-foreground">
                            Weight Loss
                        </Link>
                        <Link href="/contact" className="transition-colors hover:text-primary text-muted-foreground">
                            Contact Us
                        </Link>
                        <Link href="/shop?sale=true" className="transition-colors hover:text-primary text-muted-foreground">
                            Sale
                        </Link>
                    </nav>

                    <form onSubmit={handleSearch} className="relative hidden md:flex items-center ml-4">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="Search products..."
                            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pl-8 md:w-[150px] lg:w-[250px]"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>

                    <div className="flex items-center ml-2 md:ml-4">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted h-10 w-10"
                        >
                            <span className="sr-only">Cart</span>
                            <ShoppingCart className="h-5 w-5" />
                            {itemCount > 0 && (
                                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                    {itemCount}
                                </span>
                            )}
                        </button>
                        <button
                            className="md:hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-muted h-10 w-10 ml-2"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <span className="sr-only">Menu</span>
                            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t p-4 bg-background">
                    <form onSubmit={handleSearch} className="relative flex items-center mb-4">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="Search products..."
                            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring pl-8"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>
                    <nav className="flex flex-col space-y-4 shadow-sm pb-4">
                        <Link onClick={() => setIsMobileMenuOpen(false)} href="/about" className="font-medium transition-colors hover:text-primary text-foreground">
                            About Us
                        </Link>
                        <Link onClick={() => setIsMobileMenuOpen(false)} href="/shop?category=fajas" className="font-medium transition-colors hover:text-primary text-foreground">
                            Fajas
                        </Link>
                        <Link onClick={() => setIsMobileMenuOpen(false)} href="/shop?category=skin-care" className="font-medium transition-colors hover:text-primary text-foreground">
                            Skin Care
                        </Link>
                        <Link onClick={() => setIsMobileMenuOpen(false)} href="/shop?category=supplements" className="font-medium transition-colors hover:text-primary text-foreground">
                            Weight Loss
                        </Link>
                        <Link onClick={() => setIsMobileMenuOpen(false)} href="/contact" className="font-medium transition-colors hover:text-primary text-foreground">
                            Contact Us
                        </Link>
                        <Link onClick={() => setIsMobileMenuOpen(false)} href="/shop?sale=true" className="font-medium transition-colors hover:text-primary text-foreground">
                            Sale
                        </Link>
                    </nav>
                </div>
            )}

            <CartDrawer />
        </header>
    );
}
