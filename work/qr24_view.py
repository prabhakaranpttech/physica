from PIL import Image
im=Image.open('work/pdf-hi/p24-24.png')
w,h=im.size
print(im.size)
im.crop((int(w*.73),int(h*.70),int(w*.88),int(h*.90))).resize((600,800)).save('work/qr24-view.png')
