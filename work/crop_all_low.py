from PIL import Image
import struct
for n in range(1,34):
 p=f'work/pdf-render/rule-{n:02}.jpg'
 im=Image.open(p).convert('RGBA');w,h=im.size
 crop=im.crop((int(w*.68),int(h*.60),int(w*.95),int(h*.94)))
 with open(f'work/qr{n}.rgba','wb') as f:f.write(struct.pack('<II',crop.width,crop.height));f.write(crop.tobytes())
