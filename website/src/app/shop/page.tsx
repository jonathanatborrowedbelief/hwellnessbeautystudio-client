import { getAllProducts, getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductGrid';
import type { ProductCategory } from '@/types/product';
import Link from 'next/link';

export default async function ShopPage(props: { searchParams: Promise<{ category?: string; q?: string; sale?: string }> }) {
    const searchParams = await props.searchParams;
    const categoryParam = searchParams.category;
    const queryParam = searchParams.q;
    const saleParam = searchParams.sale;

    let products = categoryParam && categoryParam !== 'all'
        ? getProductsByCategory(categoryParam as ProductCategory)
        : getAllProducts();

    if (queryParam) {
        const q = queryParam.toLowerCase();
        products = products.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tags.some(tag => tag.toLowerCase().includes(q))
        );
    }

    if (saleParam === 'true') {
        products = products.filter(p => p.salePrice && p.salePrice.trim() !== "");
    }

    const categories = [
        { name: 'All Products', value: 'all' },
        { name: 'Skin Care', value: 'skin-care' },
        { name: 'Fajas', value: 'fajas' },
        { name: 'Supplements / Detox', value: 'supplements' },
    ];

    return (
        <div className="container mx-auto px-4 py-12 md:px-6">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                        {queryParam ? `Search Results for "${queryParam}"` : saleParam === 'true' ? 'Sale' : categoryParam ? categories.find(c => c.value === categoryParam)?.name || 'Shop' : 'All Products'}
                    </h1>
                    <p className="mt-4 text-muted-foreground">
                        Explore our collection of premium beauty and wellness products.
                    </p>
                </div>
            </div>

            {/* Category Filters */}
            <div className="mb-8 flex flex-wrap gap-2">
                {categories.map((cat) => {
                    const isActive =
                        (cat.value === 'all' && !categoryParam) ||
                        cat.value === categoryParam;

                    return (
                        <Link
                            key={cat.value}
                            href={cat.value === 'all' ? '/shop' : `/shop?category=${cat.value}`}
                            className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${!queryParam && !saleParam && isActive
                                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                }`}
                        >
                            {cat.name}
                        </Link>
                    );
                })}
            </div>

            {/* Products Grid */}
            {products.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-lg border border-dashed text-center p-8">
                    <p className="text-lg font-medium text-muted-foreground">No products found in this category.</p>
                    <Link href="/shop" className="mt-4 text-primary hover:underline">
                        View all products
                    </Link>
                </div>
            )}
        </div>
    );
}
