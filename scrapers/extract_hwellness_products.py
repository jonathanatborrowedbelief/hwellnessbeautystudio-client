#!/usr/bin/env python3
"""
Extract structured product data from hwellnessbeautystudio Firecrawl scraped markdown files.
Outputs clean JSON for Next.js backend consumption.
"""

import os
import json
import re
from pathlib import Path
from urllib.parse import unquote


def extract_product_data(md_content, product_slug):
    """Extract structured data from a product markdown file."""

    product = {
        "id": product_slug,
        "slug": product_slug,
        "name": "",
        "price": "",
        "salePrice": "",
        "description": "",
        "shortDescription": "",
        "images": [],
        "category": "",
        "tags": [],
        "inStock": True,
        "features": [],
        "ingredients": []
    }

    # Extract product name (H1 heading)
    name_match = re.search(r'^# (.+)$', md_content, re.MULTILINE)
    if name_match:
        product["name"] = name_match.group(1).strip()

    # Extract price (format: "$69.99Price" or "$6.00Price")
    price_match = re.search(r'\$(\d+\.?\d*)Price', md_content)
    if price_match:
        product["price"] = f"${price_match.group(1)}"

    # Extract description from code block (if exists)
    desc_match = re.search(r'```\n(.*?)\n```', md_content, re.DOTALL)
    if desc_match:
        desc_text = desc_match.group(1).strip()
        product["description"] = desc_text
        # Create short description (first 200 chars or first sentence)
        if '. ' in desc_text[:200]:
            product["shortDescription"] = desc_text.split('. ')[0] + '.'
        else:
            product["shortDescription"] = desc_text[:200] + ('...' if len(desc_text) > 200 else '')
    else:
        # If no code block, try to extract any paragraph after the image
        para_match = re.search(r'!\[.*?\]\(.*?\)\n\n(.+?)\n\n#', md_content, re.DOTALL)
        if para_match:
            desc_text = para_match.group(1).strip()
            product["description"] = desc_text
            product["shortDescription"] = desc_text[:200] + ('...' if len(desc_text) > 200 else '')

    # Extract product images (static.wixstatic.com URLs)
    # Look for main product image (usually the first one after menu)
    image_pattern = r'!\[(?:' + re.escape(product["name"]) + r'|.*?)\]\((https://static\.wixstatic\.com/media/[^\s\)]+)\)'
    images = re.findall(image_pattern, md_content, re.IGNORECASE)

    # Also find any standalone wixstatic URLs
    standalone_pattern = r'(https://static\.wixstatic\.com/media/9f1444_[a-f0-9]+~mv2\.\w+/[^\s\)]+)'
    all_images = images + re.findall(standalone_pattern, md_content)

    # Deduplicate and filter
    seen = set()
    for img in all_images:
        # Skip header/logo/social images
        if 'fill/w_20' in img or 'logo' in img.lower() or '3001c9b392d34772bbfdc8a72025bff5' in img:
            continue
        if img not in seen:
            product["images"].append(img)
            seen.add(img)

    # Categorize based on slug/name and description
    slug_lower = product_slug.lower()
    name_lower = product["name"].lower()
    desc_lower = product["description"].lower()

    # Category detection
    if any(word in slug_lower or word in name_lower for word in ['faja', 'girdle', 'chaleco', 'brasier', 'brazier', 'booty', 'short', 'bbl', 'compression', 'waist', 'trainer', 'vest', 'legging', 'coxis', 'thermo']):
        product["category"] = "fajas"
        product["tags"].append("fajas")
    # Check description for faja-related keywords if not already categorized
    elif any(word in desc_lower for word in ['compression garment', 'sculpting', 'shaper', 'shapewear', 'bodyshaper', 'post-surgical', 'post-operative', 'colombian faja', 'colombian compression']):
        product["category"] = "fajas"
        product["tags"].append("fajas")

    # Subcategorize fajas
    if product["category"] == "fajas":
        if 'booty' in slug_lower or 'booty' in name_lower:
            product["tags"].append("booty-lifter")
        if 'bbl' in slug_lower:
            product["tags"].append("bbl")
        if 'post' in slug_lower or 'quirurgic' in slug_lower:
            product["tags"].append("post-surgical")
        if 'compression' in slug_lower or 'compress' in name_lower:
            product["tags"].append("compression")

    elif any(word in slug_lower or word in name_lower for word in ['serum', 'cream', 'cleanser', 'moisturizer', 'mask', 'skin', 'face', 'eye', 'peptide', 'acid', 'collagen', 'gold', 'vitamin', 'makati', 'stem cell', 'spot', 'growth factor', 'exfoliant']):
        product["category"] = "skin-care"
        product["tags"].append("skin-care")
    # Check description for skin-care keywords if not already categorized
    elif any(word in desc_lower for word in ['skin care', 'anti aging', 'wrinkle', 'brightening', 'facial', 'beauty serum']):
        product["category"] = "skin-care"
        product["tags"].append("skin-care")

        # Subcategorize skin care
        if 'serum' in slug_lower or 'serum' in name_lower:
            product["tags"].append("serum")
        if 'makati' in slug_lower or 'makati' in name_lower:
            product["tags"].append("makati")
        if 'mask' in slug_lower or 'mask' in name_lower:
            product["tags"].append("mask")
        if 'gold' in slug_lower or 'gold' in name_lower:
            product["tags"].append("gold")
        if 'vitamin' in name_lower:
            product["tags"].append("vitamin-c")
        if 'collagen' in slug_lower or 'collagen' in name_lower:
            product["tags"].append("collagen")

    elif any(word in slug_lower or word in name_lower for word in ['weight', 'slim', 'diet', 'fat', 'carb', 'metabolism', 'thermogen', 'cellutox', 'energybolizer']):
        product["category"] = "weight-loss"
        product["tags"].append("weight-loss")

        if 'tea' in slug_lower or 'tea' in name_lower:
            product["tags"].append("tea")
        if 'coffee' in slug_lower or 'coffee' in name_lower:
            product["tags"].append("coffee")
        if 'energybolizer' in slug_lower or 'energybolizer' in name_lower:
            product["tags"].append("energybolizer")

    elif any(word in slug_lower or word in name_lower for word in ['abdominal', 'board', 'pillow', 'foam']):
        product["category"] = "accessories"
        product["tags"].append("accessories")

        if 'board' in slug_lower or 'board' in name_lower:
            product["tags"].append("recovery")
        if 'pillow' in slug_lower or 'pillow' in name_lower:
            product["tags"].append("bbl")

    else:
        product["category"] = "other"

    # Add quality indicators
    if 'colombian' in name_lower or 'colombiana' in name_lower:
        product["tags"].append("colombiana")
    if 'powernet' in md_content.lower():
        product["tags"].append("powernet")
    if 'advanced' in name_lower or 'premium' in name_lower:
        product["tags"].append("premium")

    return product


def main():
    """Main extraction function."""

    # Path to scraped products
    base_path = Path(__file__).parent / "hwellnessbeautystudio/.firecrawl/hwellnessbeautystudio.com/product-page"

    if not base_path.exists():
        print(f"Error: Products directory not found at {base_path}")
        return

    products = []

    # Iterate through product folders
    for product_dir in base_path.iterdir():
        if not product_dir.is_dir():
            continue

        # Get the markdown file
        md_file = product_dir / "index.md"
        if not md_file.exists():
            print(f"Warning: No index.md found in {product_dir.name}")
            continue

        # URL-decode the product slug
        product_slug = unquote(product_dir.name)

        print(f"Processing: {product_slug}")

        # Read and parse markdown
        try:
            with open(md_file, 'r', encoding='utf-8') as f:
                md_content = f.read()
        except Exception as e:
            print(f"Error reading {product_slug}: {e}")
            continue

        product_data = extract_product_data(md_content, product_slug)

        # Only add if we got at least a name and price
        if product_data["name"] and product_data["price"]:
            products.append(product_data)
        else:
            print(f"  ⚠️  Skipped (missing name or price)")

    # Sort products by category and name
    products.sort(key=lambda x: (x['category'], x['name']))

    # Output to scrapers/ directory
    output_file_scrapers = Path(__file__).parent / "hwellness_products.json"
    with open(output_file_scrapers, 'w', encoding='utf-8') as f:
        json.dump({
            "products": products,
            "categories": sorted(list(set(p['category'] for p in products))),
            "totalProducts": len(products)
        }, f, indent=2, ensure_ascii=False)

    # Also output to website src/data/ directory
    output_file_website = Path(__file__).parent.parent / "website/src/data/products.json"
    with open(output_file_website, 'w', encoding='utf-8') as f:
        json.dump({
            "products": products,
            "categories": sorted(list(set(p['category'] for p in products))),
            "totalProducts": len(products)
        }, f, indent=2, ensure_ascii=False)

    print(f"\n✅ Extracted {len(products)} products")
    print(f"📁 Output (scrapers): {output_file_scrapers}")
    print(f"📁 Output (website):  {output_file_website}")
    print(f"\nCategories found:")
    for cat in sorted(set(p['category'] for p in products)):
        count = len([p for p in products if p['category'] == cat])
        print(f"  - {cat}: {count} products")


if __name__ == "__main__":
    main()
