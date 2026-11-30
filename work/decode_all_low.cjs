const fs=require('node:fs'),jsQR=require('./package/dist/jsQR.js');
for(let n=1;n<=33;n++){const b=fs.readFileSync(`work/qr${n}.rgba`);const w=b.readUInt32LE(0),h=b.readUInt32LE(4);const r=jsQR(new Uint8ClampedArray(b.buffer,b.byteOffset+8),w,h,{inversionAttempts:'attemptBoth'});if(r)console.log(n,r.data)}
