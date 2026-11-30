from pathlib import Path
import pdfplumber
pdf=Path(r'C:\Users\prabh\Downloads\RULE BOOK - Physica 26.pdf')
out=Path('work/physica_rules_extracted.txt')
with pdfplumber.open(pdf) as doc:
    chunks=[]
    for i,page in enumerate(doc.pages,1):
        text=page.extract_text(layout=False) or ''
        chunks.append(f'\n\n===== PAGE {i} =====\n{text}')
out.write_text(''.join(chunks),encoding='utf-8')
print('pages',len(chunks),'chars',sum(map(len,chunks)))
