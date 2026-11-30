from pathlib import Path
from PIL import Image
import zxingcpp

pages = [10,12,14,16,18,20,22,24,27,29,31,34,37,39]
for page in pages:
    prefix = "qr-a" if page <= 24 else "qr-b"
    image_path = Path("work") / f"{prefix}-{page}.png"
    image = Image.open(image_path)
    results = [result.text for result in zxingcpp.read_barcodes(image) if result.text]
    print(f"PAGE {page}: {results}")
