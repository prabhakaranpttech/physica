from PIL import Image
import struct
im=Image.open('work/pdf-hi/p24x-24.png').convert('RGBA');w,h=im.size
for i,bounds in enumerate([(.68,.60,.95,.94),(.72,.69,.90,.92),(.73,.71,.88,.90),(.70,.67,.92,.94)]):
 crop=im.crop(tuple(int(v*(w if i%2==0 else h)) for i,v in enumerate(bounds)))
 # alpha no changes; grayscale threshold enhancement
 crop=crop.resize((crop.width*2,crop.height*2),Image.Resampling.NEAREST)
 with open(f'work/qr24x{i}.rgba','wb') as f:f.write(struct.pack('<II',crop.width,crop.height));f.write(crop.tobytes())
 print(i,bounds,crop.size)
