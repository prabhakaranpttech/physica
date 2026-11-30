from PIL import Image,ImageDraw
from pathlib import Path
files=sorted(Path('work/pdf-render').glob('rule-*.jpg'))
w,h=280,198
cols=4
rows=(len(files)+cols-1)//cols
sheet=Image.new('RGB',(cols*w,rows*(h+24)),(238,242,246))
draw=ImageDraw.Draw(sheet)
for i,p in enumerate(files):
 im=Image.open(p).convert('RGB'); im.thumbnail((w,h))
 x=(i%cols)*w; y=(i//cols)*(h+24)
 sheet.paste(im,(x,y+24)); draw.text((x+5,y+5),f'Page {i+1}',fill=(10,24,36))
sheet.save('work/physica-pdf-contact.jpg',quality=90)
print(sheet.size)
