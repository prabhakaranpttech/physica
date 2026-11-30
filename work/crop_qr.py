from PIL import Image
import struct
for n in [9,10]:
 p=f'work/pdf-hi/p{n}-{n:02}.png'
 im=Image.open(p).convert('RGBA')
 w,h=im.size
 box=(int(w*.68),int(h*.60),int(w*.95),int(h*.94))
 crop=im.crop(box); out=f'work/qr{n}.rgba'
 with open(out,'wb') as f:f.write(struct.pack('<II',crop.width,crop.height));f.write(crop.tobytes())
 print(n,im.size,box,crop.size)
