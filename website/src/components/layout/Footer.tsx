import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t bg-muted/20">
            <div className="container px-4 md:px-6 mx-auto py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4 md:col-span-2">
                        <Link href="/" className="font-heading font-bold text-2xl text-primary tracking-tight">
                            H WELLNESS & BEAUTY
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-sm">
                            Your premier destination for high-quality skin care, authentic fajas, and trusted wellness supplements. Enhance your natural beauty.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-semibold text-foreground">Explore</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/shop?category=fajas" className="hover:text-primary">Fajas</Link></li>
                            <li><Link href="/shop?category=skin-care" className="hover:text-primary">Skin Care</Link></li>
                            <li><Link href="/shop?category=supplements" className="hover:text-primary">Weight Loss</Link></li>
                            <li><Link href="/shop" className="hover:text-primary">All Products</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-semibold text-foreground">Support</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
                            <li><Link href="/faq" className="hover:text-primary">FAQ</Link></li>
                            <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} H Wellness Beauty Studio. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <p>These statements have not been evaluated by the FDA. Products are not intended to diagnose, treat, cure, or prevent any disease.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
