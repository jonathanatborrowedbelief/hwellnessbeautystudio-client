import json
import os
import requests
from urllib.parse import urlparse

def download_images():
    data_file = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/scrapers/products.json"
    hwellness_dir = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/assets/images-to-recreate/hwellness"
    energybolizer_dir = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/assets/images-to-recreate/energybolizer"
    
    with open(data_file, 'r') as f:
        data = json.load(f)
        
    for product in data.get('products', []):
        slug = product.get('slug', 'unknown')
        images = product.get('images', [])
        
        for index, img_url in enumerate(images):
            try:
                print(f"Downloading {img_url}")
                response = requests.get(img_url, stream=True, timeout=10)
                response.raise_for_status()
                
                # Determine extension based on URL or Content-Type
                ext = ".jpg"
                if ".png" in img_url.lower(): ext = ".png"
                elif ".webp" in img_url.lower(): ext = ".webp"
                
                filename = f"{slug}_image_{index}{ext}"
                
                target_dir = None
                if "wixstatic.com" in img_url:
                    target_dir = hwellness_dir
                elif "energybolizer.com" in img_url:
                    target_dir = energybolizer_dir
                
                if target_dir:
                    filepath = os.path.join(target_dir, filename)
                    with open(filepath, 'wb') as out_file:
                        for chunk in response.iter_content(chunk_size=8192):
                            out_file.write(chunk)
                    print(f"Saved to {filepath}")
                else:
                    print(f"Skipping unknown domain: {img_url}")
                    
            except Exception as e:
                print(f"Error downloading {img_url}: {e}")

if __name__ == "__main__":
    download_images()
