import Link from "next/link";
import Image from "next/image";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { StorySnippet } from "@/components/home/StorySnippet";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://static.wixstatic.com/media/9f1444_618dd6be41dd4cc784037271893fef6c~mv2.jpg/v1/fill/w_2800,h_1300,al_r,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/9f1444_618dd6be41dd4cc784037271893fef6c~mv2.jpg"
              alt="H Wellness Beauty Studio - Skincare and Body"
              fill
              className="object-cover object-right md:object-center"
              priority
            />
            {/* Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
          </div>

          <div className="container relative z-10 px-4 md:px-6 mx-auto">
            <div className="flex flex-col max-w-2xl space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-foreground">
                  Elevated Beauty, <span className="block text-primary">Redefined.</span>
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl text-foreground/80 font-medium">
                  Where Confidence Meets Luxury
                </p>
                <div className="w-16 h-1 bg-primary rounded-full mt-4" />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/shop" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-white shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  Explore Collection
                </Link>
                <Link href="/about" className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background/50 backdrop-blur-sm px-8 text-sm font-medium shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Fajas / Featured Collection */}
        <section className="w-full py-16 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <h3 className="text-sm font-medium tracking-widest text-primary uppercase mb-2">Signature Collection</h3>
            <h2 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-6">Premium Fajas</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground mb-8">
              H Wellness Beauty Studio is your authorized source for premium Colombian fajas and shapewear.
              Designed to sculpt, support, and enhance your natural curves.
            </p>
            <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-2xl shadow-lg mb-8">
              <Image
                src="https://static.wixstatic.com/media/9f1444_c9dfd443d2194b6f81ff021bd57a22d8~mv2.jpg/v1/fill/w_1800,h_1000,al_t,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/9f1444_c9dfd443d2194b6f81ff021bd57a22d8~mv2.jpg"
                alt="Premium Colombian Fajas"
                fill
                className="object-cover object-top"
              />
            </div>
            <Link href="/shop?category=fajas" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-10 text-sm font-medium text-white shadow transition-colors hover:bg-primary/90">
              Shop Fajas
            </Link>
          </div>
        </section>

        <CategoryGrid />

        {/* Top Products Slider (Pre-existing) */}
        <div className="w-full bg-background border-t">
          <div className="container px-4 md:px-6 mx-auto pt-16 -mb-8">
            <div className="flex flex-col items-center justify-center space-y-2 text-center">
              <h3 className="text-sm font-medium tracking-widest text-primary uppercase">Curated Essentials</h3>
              <h2 className="text-3xl font-heading font-medium tracking-tight">H Wellness Skin Care</h2>
            </div>
          </div>
          <FeaturedProducts />
        </div>

        <StorySnippet />
      </main>
    </div>
  );
}
