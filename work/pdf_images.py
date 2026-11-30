from pypdf import PdfReader
r=PdfReader(r'C:\Users\prabh\Downloads\RULE BOOK - Physica 26.pdf')
for n in [9,10,11,12,13,14,16,18,21,23,24,27,30,32]:
 p=r.pages[n-1]
 print(n,[(im.name,im.image.size,im.image.mode) for im in p.images])
