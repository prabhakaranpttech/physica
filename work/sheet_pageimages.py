from PIL import Image,ImageDraw
from pathlib import Path
fs=sorted(Path('work/page9imgs').glob('*'))
out=Image.new('RGB',(900,((len(fs)+2)//3)*310),'white');d=ImageDraw.Draw(out)
for i,p in enumerate(fs):
 im=Image.open(p).convert('RGB'); im.thumbnail((290,270)); x=(i%3)*300;y=(i//3)*310;out.paste(im,(x,y+30));d.text((x+5,y+5),p.name,fill='black')
out.save('work/page9imgs-sheet.jpg')
