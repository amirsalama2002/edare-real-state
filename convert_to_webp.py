
from PIL import Image
import pillow_avif
from pathlib import Path

folder = Path("public/imgse")

extensions = {".jpg", ".jpeg", ".png", ".avif"}

for file in folder.iterdir():
    if file.suffix.lower() not in extensions:
        continue

    output = file.with_suffix(".webp")

    try:
        with Image.open(file) as img:
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if "transparency" in img.info else "RGB")

            img.save(output, "WEBP", quality=82, method=6)

        print(f"Converted: {file.name} -> {output.name}")

    except Exception as e:
        print(f"Error: {file.name}: {e}")

print("Conversion completed!")
