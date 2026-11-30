from PIL import Image
import struct
for n in [13,18,23,24]:
 im=Image.open(f'work/pdf-render/rule-{n:02}.jpg').convert('RGBA');w,h=im.size
 # Tight crop around the QR in the lower-right quadrant, with a white margin.
 crop=im.crop((int(w*.70),int(h*.63),int(w*.90),int(h*.86)))
 crop=crop.resize((crop.width*5,crop.height*5),Image.Resampling.NEAREST)
 with open(f'work/qr{n}.rgba','wb') as f:f.write(struct.pack('<II',crop.width,crop.height));f.write(crop.tobytes())
