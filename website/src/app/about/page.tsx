import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex-1">
                <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
                    <div className="container px-4 md:px-6 mx-auto text-center">
                        <h1 className="text-4xl font-heading font-bold tracking-tighter sm:text-5xl md:text-6xl text-foreground">
                            Our <span className="text-primary">Story</span>
                        </h1>
                        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed font-sans mt-4">
                            Enhancing natural beauty and promoting holistic wellness from within.
                        </p>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 bg-background">
                    <div className="container px-4 md:px-6 mx-auto">
                        <div className="grid gap-12 lg:grid-cols-2 items-center">
                            <div className="space-y-6">
                                <h2 className="text-3xl font-heading font-bold tracking-tighter sm:text-4xl">
                                    Welcome to H Wellness Beauty Studio
                                </h2>
                                <p className="text-muted-foreground md:text-lg leading-relaxed">
                                    At H Wellness Beauty Studio, we believe that true beauty starts with how you feel. We are dedicated to providing our clients with the highest quality products—from authentic Colombian fajas that sculpt and support, to premium skincare that nourishes, and trusted supplements that aid in your weight loss journey.
                                </p>
                                <p className="text-muted-foreground md:text-lg leading-relaxed">
                                    Our mission is to empower individuals to look and feel their absolute best by offering specialized solutions that deliver real results. We carefully curate our product line to ensure safety, efficacy, and unmatched quality.
                                </p>
                                <div className="pt-4">
                                    <Link href="/shop" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
                                        Explore Our Products
                                    </Link>
                                </div>
                            </div>
                            <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden rounded-xl bg-muted">
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                    [Studio / Team Image Placeholder]
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
