from PIL import Image,ImageOps
import struct
im=Image.open('work/pdf-hi/p24-24.png').convert('L')
w,h=im.size
# isolate QR and quiet zone; drop the blue frame and pale background variations
crop=im.crop((int(w*.73),int(h*.71),int(w*.88),int(h*.90)))
crop=crop.point(lambda p: 0 if p < 100 else 255).resize((crop.width*3,crop.height*3),Image.Resampling.NEAREST).convert('RGBA')
crop.save('work/qr24-bw.png')
with open('work/qr24-bw.rgba','wb') as f:f.write(struct.pack('<II',crop.width,crop.height));f.write(crop.tobytes())
print(crop.size)
