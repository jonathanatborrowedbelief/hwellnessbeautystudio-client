import os
import json
import time
import subprocess
from urllib.parse import urlparse

# Scrape the main categories found in the homepage JSON
categories = [
    "https://www.farmasius.com/barbiespino/product-list/makeup",
    "https://www.farmasius.com/barbiespino/product-list/skin-care",
    "https://www.farmasius.com/barbiespino/product-list/nutrition",
    "https://www.farmasius.com/barbiespino/product-list/self-care",
    "https://www.farmasius.com/barbiespino/product-list/hair-care",
    "https://www.farmasius.com/barbiespino/product-list/men"
]

out_dir = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/scrapers/farmasi"

print("Starting Farmasi Firecrawl Agent extraction...")

combined_products = []

for url in categories:
    category_slug = url.split('/')[-1]
    print(f"\\nExtraction for category: {category_slug}")
    
    out_file = os.path.join(out_dir, f"{category_slug}.json")
    
    # Run firecrawl agent on the category page
    cmd = [
        "firecrawl", "agent", 
        "extract products: name, description, price, and all image URLs", 
        "--urls", url, 
        "--schema", '{"type":"object","properties":{"products":{"type":"array","items":{"type":"object","properties":{"name":{"type":"string"},"description":{"type":"string"},"price":{"type":"string"},"images":{"type":"array","items":{"type":"string"}}}}}}}',
        "--wait", 
        "-o", out_file
    ]
    
    try:
        subprocess.run(cmd, check=True)
        print(f"Successfully processed {category_slug}")
        
        # Read the resulting JSON and append to our master list
        if os.path.exists(out_file):
            with open(out_file, 'r') as f:
                content = f.read()
                # Firecrawl CLI output often contains some status text before the JSON
                # We'll try to parse just the JSON part
                try:
                    # Find where the JSON actually starts
                    if "Result:" in content:
                        json_str = content.split("Result:")[1].strip()
                        data = json.loads(json_str)
                        if "products" in data:
                            for p in data["products"]:
                                p["category"] = category_slug
                            combined_products.extend(data["products"])
                except Exception as e:
                    print(f"Could not parse JSON for {category_slug}: {e}")
                    
    except subprocess.CalledProcessError as e:
        print(f"Failed to scrape {url}: {e}")
        
    time.sleep(2) # brief pause between categories

# Save final structured output like products.json
final_output = {
    "products": [],
    "categories": [c.split('/')[-1] for c in categories]
}

for i, p in enumerate(combined_products):
    product_dict = {
        "id": f"farmasi-{i}",
        "slug": p.get("name", "").lower().replace(" ", "-").replace("/", "-") if p.get("name") else f"product-{i}",
        "name": p.get("name", "Unknown Farmasi Product"),
        "price": p.get("price", "$0.00"),
        "salePrice": "",
        "description": p.get("description", ""),
        "shortDescription": p.get("description", "")[:150] + "..." if p.get("description") else "",
        "images": p.get("images", []),
        "category": p.get("category", "other"),
        "tags": ["farmasi", p.get("category", "other")],
        "inStock": True,
        "features": [],
        "ingredients": []
    }
    final_output["products"].append(product_dict)

final_output["totalProducts"] = len(final_output["products"])

with open(os.path.join(out_dir, "farmasi_products.json"), "w") as f:
    json.dump(final_output, f, indent=2)

print(f"\\nFinished! Extracted {len(final_output['products'])} total products.")
print("Saved to: " + os.path.join(out_dir, "farmasi_products.json"))
