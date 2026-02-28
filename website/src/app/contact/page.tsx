export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex-1">
                <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
                    <div className="container px-4 md:px-6 mx-auto text-center">
                        <h1 className="text-4xl font-heading font-bold tracking-tighter sm:text-5xl md:text-6xl text-foreground">
                            Contact <span className="text-primary">Us</span>
                        </h1>
                        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed font-sans mt-4">
                            We'd love to hear from you. Get in touch with our studio.
                        </p>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 bg-background">
                    <div className="container px-4 md:px-6 mx-auto max-w-5xl">
                        <div className="grid gap-12 lg:grid-cols-2">
                            {/* Contact Info */}
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-2xl font-heading font-semibold mb-6">Get In Touch</h2>
                                    <div className="space-y-4 text-muted-foreground">
                                        <div className="flex items-start space-x-3">
                                            <span className="font-medium text-foreground min-w-[80px]">Email:</span>
                                            <span>info@hwellnessbeautystudio.com</span>
                                        </div>
                                        <div className="flex items-start space-x-3">
                                            <span className="font-medium text-foreground min-w-[80px]">Phone:</span>
                                            <span>(555) 123-4567</span>
                                        </div>
                                        <div className="flex items-start space-x-3">
                                            <span className="font-medium text-foreground min-w-[80px]">Address:</span>
                                            <span>123 Wellness Way, Suite 100<br />Beauty City, BC 12345</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-2xl font-heading font-semibold mb-6">Business Hours</h2>
                                    <div className="space-y-2 text-muted-foreground">
                                        <div className="flex justify-between max-w-[300px]">
                                            <span>Monday - Friday</span>
                                            <span>9:00 AM - 7:00 PM</span>
                                        </div>
                                        <div className="flex justify-between max-w-[300px]">
                                            <span>Saturday</span>
                                            <span>10:00 AM - 5:00 PM</span>
                                        </div>
                                        <div className="flex justify-between max-w-[300px]">
                                            <span>Sunday</span>
                                            <span>Closed</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form Placeholder */}
                            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 md:p-8">
                                <h3 className="text-xl font-heading font-semibold mb-6">Send us a message</h3>
                                <form className="space-y-4">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium leading-none">Name</label>
                                        <input id="name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Your name" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
                                        <input id="email" type="email" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="your@email.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium leading-none">Message</label>
                                        <textarea id="message" className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="How can we help you?" />
                                    </div>
                                    <button className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2" type="button">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
