#!/usr/bin/env python3
"""
Extract structured product data from Firecrawl scraped markdown files.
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

    # Extract product name (usually in h1)
    name_match = re.search(r'^# (.+)$', md_content, re.MULTILINE)
    if name_match:
        product["name"] = name_match.group(1).strip()

    # Extract regular price
    price_match = re.search(r'Regular price\s*\$?([\d,]+\.?\d*)', md_content, re.IGNORECASE)
    if price_match:
        product["price"] = f"${price_match.group(1)}"

    # Extract sale price
    sale_match = re.search(r'Sale price\s*\$?([\d,]+\.?\d*)', md_content, re.IGNORECASE)
    if sale_match:
        product["salePrice"] = f"${sale_match.group(1)}"

    # Check stock status
    if "Sold Out" in md_content or "sold out" in md_content:
        product["inStock"] = False

    # Extract images (CDN URLs)
    image_pattern = r'https://www\.energybolizer\.com/cdn/shop/[^\s\)"]+'
    images = re.findall(image_pattern, md_content)
    # Deduplicate and filter for product images (not thumbnails)
    seen = set()
    for img in images:
        if '1024x1024' in img or '420x' in img or 'files/' in img:
            if img not in seen:
                product["images"].append(img)
                seen.add(img)

    # Extract description (content between price and footer/sharing)
    desc_pattern = r'(?:Regular price.*?\n\n)(.*?)(?:\n\n(?:Share|Tweet|Pin|footer|Testimonials|Instagram))'
    desc_match = re.search(desc_pattern, md_content, re.DOTALL | re.IGNORECASE)
    if desc_match:
        desc_text = desc_match.group(1).strip()
        # Clean up the description
        desc_text = re.sub(r'\[.*?\]\(.*?\)', '', desc_text)  # Remove links
        desc_text = re.sub(r'\n{3,}', '\n\n', desc_text)  # Normalize spacing
        product["description"] = desc_text[:500]  # First 500 chars for short desc
        product["shortDescription"] = desc_text[:200]  # First 200 for card view

    # Categorize based on slug/name
    slug_lower = product_slug.lower()
    name_lower = product["name"].lower()

    if 'tea' in slug_lower or 'tea' in name_lower:
        product["category"] = "tea"
        product["tags"].append("tea")
    elif 'combo' in slug_lower or 'kit' in name_lower:
        product["category"] = "combo-kits"
        product["tags"].append("combo")
        product["tags"].append("weight-loss-kit")
    elif 'cafe' in slug_lower or 'tolex' in slug_lower or 'coffee' in name_lower:
        product["category"] = "coffee"
        product["tags"].append("coffee")
    elif 'advanced' in name_lower:
        product["category"] = "capsules"
        product["tags"].append("capsules")
        product["tags"].append("advanced-formula")
    elif 'original' in name_lower:
        product["category"] = "capsules"
        product["tags"].append("capsules")
        product["tags"].append("original-formula")
    elif 'fusion' in name_lower:
        product["category"] = "capsules"
        product["tags"].append("capsules")
        product["tags"].append("fusion")
    else:
        product["category"] = "supplements"

    # Add common tags
    if 'weight' in name_lower or 'weightloss' in slug_lower:
        product["tags"].append("weight-loss")
    if 'energybolizer' in name_lower:
        product["tags"].append("energybolizer")
    if 'natural' in md_content.lower():
        product["tags"].append("natural")
    if 'herbal' in md_content.lower():
        product["tags"].append("herbal")

    return product


def main():
    """Main extraction function."""

    # Path to scraped products
    base_path = Path(__file__).parent / "energybolizer/.firecrawl/energybolizer.com/products"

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
        with open(md_file, 'r', encoding='utf-8') as f:
            md_content = f.read()

        product_data = extract_product_data(md_content, product_slug)
        products.append(product_data)

    # Sort products by category and name
    products.sort(key=lambda x: (x['category'], x['name']))

    # Output JSON
    output_file = Path(__file__).parent / "products.json"
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump({
            "products": products,
            "categories": list(set(p['category'] for p in products)),
            "totalProducts": len(products)
        }, f, indent=2, ensure_ascii=False)

    print(f"\n✅ Extracted {len(products)} products")
    print(f"📁 Output: {output_file}")
    print(f"\nCategories found:")
    for cat in set(p['category'] for p in products):
        count = len([p for p in products if p['category'] == cat])
        print(f"  - {cat}: {count} products")


if __name__ == "__main__":
    main()
