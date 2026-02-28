import Image from "next/image";
import Link from "next/link";

export function StorySnippet() {
    return (
        <section className="w-full py-16 md:py-24 bg-secondary/30">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">

                    {/* Image Column */}
                    <div className="relative mx-auto lg:mx-0 w-full max-w-sm aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                        <Image
                            src="https://static.wixstatic.com/media/9f1444_69d706f6bb4a4e0b9b1db28dc1aea42d~mv2.webp/v1/fill/w_630,h_846,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/9f1444_c01b4ec3c9a64580b06256fefd325b49_mv2.webp"
                            alt="H Wellness Beauty Studio - Our Story"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {/* Decorative background element behind image */}
                        <div className="absolute -inset-4 z-[-1] rounded-3xl bg-primary/10 blur-xl" />
                    </div>

                    {/* Text Column */}
                    <div className="flex flex-col justify-center space-y-6 lg:pl-12">
                        <div className="space-y-2">
                            <span className="text-sm font-medium tracking-widest text-primary uppercase">Our Story</span>
                            <h2 className="text-3xl md:text-5xl font-heading font-medium tracking-tight text-foreground">
                                From a Dream... <span className="block text-primary italic">To reality.</span>
                            </h2>
                        </div>

                        <p className="text-muted-foreground md:text-lg leading-relaxed pt-4">
                            At H Wellness Beauty Studio, we believe in transformation from the inside out.
                            From body contouring and fajas to skin care and wellness products, we have everything you need.
                        </p>

                        <p className="text-muted-foreground md:text-lg leading-relaxed">
                            We strive to make a difference and are inspired to help you every step of the way on your journey
                            to a healthier, happier you. That is the H Wellness difference.
                        </p>

                        <div className="pt-6">
                            <Link
                                href="/about"
                                className="inline-flex h-12 items-center justify-center rounded-md border-2 border-primary bg-transparent px-8 text-sm font-medium transition-colors hover:bg-primary hover:text-white"
                            >
                                Read Our Full Story
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
