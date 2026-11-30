from hashlib import sha256
from io import BytesIO
from pypdf import PdfReader
from PIL import Image
import zxingcpp

path = r"C:\Users\prabh\Downloads\RULE BOOK (7).pdf"
doc = PdfReader(path)
pages = [10, 12, 14, 16, 18, 20, 22, 24, 27, 29, 31, 34, 37, 39]
seen = set()
for page_no in pages:
    page = doc.pages[page_no - 1]
    found = []
    for image in page.images:
        key = sha256(image.data).hexdigest()
        if key in seen:
            continue
        seen.add(key)
        try:
            with Image.open(BytesIO(image.data)) as pic:
                if pic.width < 180 or pic.height < 120:
                    continue
                results = zxingcpp.read_barcodes(pic.copy())
                for result in results:
                    if result.text:
                        found.append(result.text)
        except Exception:
            pass
    print(f"PAGE {page_no}: {found}")
