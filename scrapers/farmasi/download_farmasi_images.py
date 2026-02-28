import os
import json
import requests
import time

products_file = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/scrapers/farmasi/farmasi_products.json"
output_dir = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/assets/images-to-recreate/farmasi"

# Read products
with open(products_file, 'r') as f:
    data = json.load(f)

products = data.get("products", [])

print(f"Loaded {len(products)} Farmasi products to process for images.")

downloaded_count = 0

for p in products:
    slug = p.get("slug")
    images = p.get("images", [])
    
    if not images:
        continue
        
    for index, img_url in enumerate(images):
        if not img_url:
            continue
            
        ext = "jpg" # Default
        if ".png" in img_url.lower(): ext = "png"
        elif ".webp" in img_url.lower(): ext = "webp"
        
        filename = f"{slug}_image_{index}.{ext}"
        filepath = os.path.join(output_dir, filename)
        
        # Avoid duplicate downloads
        if os.path.exists(filepath):
            continue
            
        try:
            print(f"Downloading {img_url}")
            headers = {'User-Agent': 'Mozilla/5.0'}
            response = requests.get(img_url, headers=headers, stream=True, timeout=10)
            
            if response.status_code == 200:
                with open(filepath, 'wb') as out_f:
                    for chunk in response.iter_content(1024):
                        out_f.write(chunk)
                downloaded_count += 1
                print(f"Saved to {filepath}")
            else:
                print(f"Failed to download {img_url}. Status: {response.status_code}")
                
        except Exception as e:
            print(f"Error downloading {img_url}: {e}")
            
        time.sleep(0.5)

print(f"\\nFinished! Downloaded {downloaded_count} Farmasi images.")
