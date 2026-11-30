from pypdf import PdfReader
from pathlib import Path
r=PdfReader(r'C:\Users\prabh\Downloads\RULE BOOK - Physica 26.pdf')
out=Path('work/page9imgs');out.mkdir(exist_ok=True)
seen=set()
for i,x in enumerate(r.pages[8].images):
 im=x.image
 key=(im.size,im.mode,im.tobytes()[:50])
 if key in seen: continue
 seen.add(key)
 im.save(out/f'{i}_{x.name}')
 print(i,x.name,im.size,im.mode)
