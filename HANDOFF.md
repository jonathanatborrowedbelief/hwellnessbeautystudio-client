# H Wellness Beauty Studio - Project Handoff

Welcome to the H Wellness Beauty Studio project! This document outlines the current state of the project, what has been completed, and the detailed next steps required to take this website across the finish line.

## 🏗️ Project Overview

This is a custom built Next.js (App Router) + Tailwind CSS + Stripe e-commerce site designed to replace the client's previous Wix site. The client was previously selling Energybolizer products alongside their own ("H Wellness" fajas and skincare).

Because the business owners have split, **all product images on the site must be recreated** to reflect the current sole owner's brand.

## ✅ What Has Been Completed

1. **Frontend Foundation:** A custom Next.js frontend has been built matching the H Wellness branding (colors, typography, logo). E-commerce UI components (Product Cards, Product Grids, Cart Drawer) are fully implemented.
2. **Data Scraping:** All product data (descriptions, pricing, variants) was scraped from the previous Wix site and the Energybolizer website.
3. **Data Integration:** The scraped data has been structured into JSON (`website/src/data/products.json`) which powers the frontend. Strongly typed TypeScript interfaces and utility functions are in place to fetch this data.
4. **Stripe Backend:** The entire checkout flow is wired up.
   - Cart Drawer integrates with a `/api/checkout` API route.
   - The route creates Stripe Checkout Sessions and redirects users securely.
   - A success page (`/checkout/success`) handles post-payment routing and cart clearing.
5. **Image Organization:** We downloaded all the currently hotlinked Wix, Energybolizer, and Farmasi images and separated them into local folders for easy reference during the recreation process:
   - `assets/images-to-recreate/hwellness/` (130 images)
   - `assets/images-to-recreate/energybolizer/` (8 products)
   - `assets/images-to-recreate/farmasi/` (77 products, 64 images)

---

## 🚀 Detailed Next Steps (Your To-Do List)

### Phase 1: Image Recreation & Integration

This is the most critical next step. The currently active `website/src/data/products.json` file is hotlinking images from the old wixstatic URLs.

1. **Create New Images:** Use the downloaded reference images in `assets/images-to-recreate/` to design/shoot new product images that do not belong to the previous couple's branding.
2. **Store Locally:** Place the newly created, web-optimized images into the Next.js `public` directory (e.g., `website/public/images/products/`).
3. **Update Data:** Open `website/src/data/products.json` and replace all the old external URL hotlinks in the `"images": []` arrays with the new local paths (e.g., `"/images/products/new-faja-pic.jpg"`).

### Phase 2: Copywriting & Contact Info

1. **Update Site Copy:** Review the site's text content. While the product descriptions have been ported over, generic placeholder text on the homepage or "About Us" sections needs to be replaced with the client's final copy.
2. **Contact Details:** The client's specific contact information, business location, and social media links need to be populated in the site's footer and Contact page.

### Phase 3: Stripe Configuration & Testing

The Stripe code is written, but it needs environment keys to function.

1. **Environment Variables:** Obtain the Stripe Secret Key and Publishable Key for the client's Stripe account.
2. **Configure `.env.local`:** Create an `.env.local` file in the `website/` directory (use `.env.example` if it exists, or just create it):

   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. **End-to-End Test:** Run the dev server (`npm run dev`). Add a product to the cart, click checkout, and ensure you are redirected to Stripe. Complete a test payment using Strike's test cards, and ensure you are redirected to the success page.

### Phase 4: Production Deployment

1. **Vercel Setup:** The site is optimized for Vercel deployment. Link the GitHub repository to Vercel.
2. **Production Variables:** Add the *live* Stripe keys to the Vercel project environment variables.
3. **Stripe Webhooks (Optional):** If the client needs backend order fulfillment or custom email receipts, configure a Stripe Webhook endpoint in Next.js and register the webhook URL in the Stripe Dashboard.
4. **Domain:** Point the client's custom domain to Vercel.

Good luck shipping! Let us know if you have any questions about the architecture.
