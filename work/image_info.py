from io import BytesIO
from pypdf import PdfReader
from PIL import Image

doc = PdfReader(r"C:\Users\prabh\Downloads\RULE BOOK (7).pdf")
for pno in range(8, 39):
    page = doc.pages[pno]
    images = []
    for index, image in enumerate(page.images):
        try:
            with Image.open(BytesIO(image.data)) as pic:
                width, height = pic.size
            if width > 40 and height > 40:
                images.append((index, image.name, width, height, len(image.data)))
        except Exception:
            pass
    if images:
        print(pno + 1, images)
