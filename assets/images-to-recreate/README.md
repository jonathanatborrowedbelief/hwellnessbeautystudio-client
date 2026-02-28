# Recreating Project Images

The images for the H Wellness Beauty Studio project have been downloaded and organized to help you recreate them. Because the client couple has split, all images previously used on the website (hotlinked from Wix) and the original Energybolizer products need to be recreated to reflect the new brand and ownership.

## Where to Find the Files

1. **Energybolizer Images to Recreate:**
   Directory: `/assets/images-to-recreate/energybolizer/`
   Description: Contains the 8 Energybolizer products (capsules, coffee, combo-kits, tea).

2. **H Wellness Images to Recreate:**
   Directory: `/assets/images-to-recreate/hwellness/`
   Description: Contains 130 variations of H Wellness fajas and skincare products.

3. **Farmasi Images to Recreate:**
   Directory: `/assets/images-to-recreate/farmasi/`
   Description: Contains 64 variations of Farmasi beauty, nutrition, and self-care products scraped from the barbiespino url.

## Context on JSON Files

Currently, the `products.json` files contain physical links to the web domains.

- `/website/src/data/products.json`: The active frontend data map. Hotlinks to `wixstatic.com`.
- `/scrapers/products.json`: The scraped product data list. Hotlinks to `energybolizer.com`.

Once the images are recreated, the respective `images` arrays inside these JSON files will need to be updated to point to the new, local assets (e.g., `/images/products/new-image.jpg` placed inside the Next.js `website/public` output folder).
