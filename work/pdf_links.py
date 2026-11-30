from pypdf import PdfReader
p=r'C:\Users\prabh\Downloads\RULE BOOK - Physica 26.pdf'
r=PdfReader(p)
for i,page in enumerate(r.pages,1):
    links=[]
    for a in page.get('/Annots',[]):
        o=a.get_object()
        if o.get('/A',{}).get('/URI'): links.append(o['/A']['/URI'])
    if links: print(i, *links, sep='\n  ')
print('annotations checked; total pages:',len(r.pages))
