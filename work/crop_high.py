from PIL import Image
import struct
for n in [13,23,24]:
 im=Image.open(f'work/pdf-hi/p{n}-{n:02}.png').convert('RGBA');w,h=im.size
 crop=im.crop((int(w*.68),int(h*.60),int(w*.95),int(h*.94)))
 with open(f'work/qr{n}.rgba','wb') as f:f.write(struct.pack('<II',crop.width,crop.height));f.write(crop.tobytes())
 print(n,im.size,crop.size)

