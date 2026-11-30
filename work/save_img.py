from pypdf import PdfReader
r=PdfReader(r'C:\Users\prabh\Downloads\RULE BOOK - Physica 26.pdf')
im=next(x.image for x in r.pages[8].images if x.image.width>1600 and x.image.height>900)
im.save('work/page9image.jpg')
print(im.size)
