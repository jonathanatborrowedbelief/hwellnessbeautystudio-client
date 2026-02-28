import os
from PIL import Image

def process_logo():
    # Paths
    src_path = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/assets/logo/logo_color_scheme.jpeg"
    dest_path = "/Users/jonathan/Desktop/AntiGravity_Master/clients/hwellnessbeautystudio/website/public/logo.png"

    # Open image
    img = Image.open(src_path).convert("RGBA")
    
    # Image is 1440 x 1485. It has 3 rows (Gris, Ocre, Blanco) and 3 columns.
    # The bottom row (Blanco) starts around y = 1000.
    # The left logo in the bottom row is around x=200 to x=600, y=1050 to y=1400.
    
    # We will crop the bottom middle logo (Ocre H, Gris text on White background)
    # The middle column is around x = 480 to 960
    # Let's do a safe crop box for the bottom middle logo
    box = (500, 1050, 940, 1400)
    cropped = img.crop(box)
    
    # To make white transparent, find all very bright pixels and set alpha to 0
    datas = cropped.getdata()
    newData = []
    
    # The background is white (255, 255, 255)
    for item in datas:
        # If it's close to white
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            newData.append((255, 255, 255, 0)) # transparent
        else:
            newData.append(item)
            
    cropped.putdata(newData)
    
    # Now lets crop the transparent borders so it fits tightly
    bbox = cropped.getbbox()
    if bbox:
        cropped = cropped.crop(bbox)
        
    cropped.save(dest_path, "PNG")
    print(f"Saved cropped logo to {dest_path} (size: {cropped.size})")

if __name__ == "__main__":
    process_logo()
