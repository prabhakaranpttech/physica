import sys
sys.path.insert(0,'work/pythonlibs')
from pypdf import PdfReader
import zxingcpp
r=PdfReader(r'C:\Users\prabh\Downloads\RULE BOOK - Physica 26.pdf')
for n in [9,10,11,12,13,14,16,18,21,23,24,27,30,32]:
 p=r.pages[n-1]; seen=set(); vals=[]
 for item in p.images:
  im=item.image
  if im.width<1000 or im.height<700 or (im.width,im.height) in seen: continue
  seen.add((im.width,im.height))
  for b in zxingcpp.read_barcodes(im): vals.append(b.text)
 print(n, vals or 'NO QR DECODE')
