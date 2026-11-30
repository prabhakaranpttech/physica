const fs=require('node:fs'),jsQR=require('./package/dist/jsQR.js');
for(const n of [9,10]){const b=fs.readFileSync(`work/qr${n}.rgba`);const w=b.readUInt32LE(0),h=b.readUInt32LE(4);const r=jsQR(new Uint8ClampedArray(b.buffer,b.byteOffset+8),w,h,{inversionAttempts:'attemptBoth'});console.log(n,w,h,r?.data||'NO QR')}

