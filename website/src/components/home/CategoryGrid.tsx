import Image from "next/image";
import Link from "next/link";

const categories = [
    {
        title: "Weight Loss",
        href: "/shop?category=supplements",
        imageSrc: "https://static.wixstatic.com/media/9f1444_eff46ec3a8ec490493b6488b31b5fd39~mv2.jpg/v1/fill/w_535,h_520,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/9f1444_eff46ec3a8ec490493b6488b31b5fd39~mv2.jpg",
    },
    {
        title: "Skincare",
        href: "/shop?category=skincare",
        imageSrc: "https://static.wixstatic.com/media/9f1444_a7c7911c99c24751a06cd9866d03af13~mv2.jpg/v1/fill/w_559,h_520,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/9f1444_a7c7911c99c24751a06cd9866d03af13~mv2.jpg",
    },
    {
        title: "Fajas",
        href: "/shop?category=fajas",
        imageSrc: "https://static.wixstatic.com/media/9f1444_ceffb324f0624160921be854708ebe51~mv2.jpg/v1/fill/w_559,h_520,al_t,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/9f1444_ceffb324f0624160921be854708ebe51~mv2.jpg",
    },
];

export function CategoryGrid() {
    return (
        <section className="w-full py-16 md:py-24 bg-background">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-heading font-medium tracking-tight sm:text-4xl md:text-5xl">
                        Discover More
                    </h2>
                    <div className="h-1 w-20 bg-primary/40 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {categories.map((category) => (
                        <Link
                            key={category.title}
                            href={category.href}
                            className="group relative aspect-square overflow-hidden rounded-xl bg-muted"
                        >
                            <Image
                                src={category.imageSrc}
                                alt={category.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                            {/* Text Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                                <h3 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-wider uppercase drop-shadow-md">
                                    {category.title}
                                </h3>
                                <span className="mt-4 inline-flex items-center justify-center px-6 py-2 border-2 border-white text-white text-sm font-medium tracking-widest uppercase transition-colors hover:bg-white hover:text-black">
                                    Shop Now
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
