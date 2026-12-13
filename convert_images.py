
from PIL import Image
import pillow_avif
from pathlib import Path

# Images folder
INPUT_DIR = Path(__file__).parent / "public" / "imgse"

# AVIF quality
QUALITY = 75

# Supported formats
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}

def convert_images():

    if not INPUT_DIR.exists():
        print("Images folder not found!")
        print(INPUT_DIR)
        return

    images = [
        p for p in INPUT_DIR.iterdir()
        if p.is_file() and p.suffix.lower() in EXTENSIONS
    ]

    print(f"Found {len(images)} images")

    for image_path in images:

        try:
            output_path = image_path.with_suffix(".avif")

            with Image.open(image_path) as img:

                if img.mode not in ("RGB", "RGBA"):
                    img = img.convert("RGB")

                img.save(
                    output_path,
                    format="AVIF",
                    quality=QUALITY,
                    speed=6
                )

            old_size = image_path.stat().st_size
            new_size = output_path.stat().st_size

            saving = (1 - new_size / old_size) * 100

            print(f"\nConverted: {image_path.name}")
            print(f"Original: {old_size / 1024:.1f} KB")
            print(f"AVIF: {new_size / 1024:.1f} KB")
            print(f"Saved: {saving:.1f}%")

        except Exception as error:
            print(f"Error: {image_path.name}: {error}")

    print("\nAll conversions finished!")

if __name__ == "__main__":
    convert_images()
