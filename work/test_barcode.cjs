const http=require('node:http'),fs=require('node:fs');const {chromium}=require('playwright');
const img=fs.readFileSync('work/pdf-hi/p9-09.png');
const server=http.createServer((req,res)=>{res.setHeader('content-type','image/png');res.end(img)}).listen(4210,'127.0.0.1',async()=>{
 try{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox']});const p=await b.newPage();await p.goto('http://127.0.0.1:4210');console.log('BarcodeDetector:',await p.evaluate(()=>typeof BarcodeDetector));const codes=await p.evaluate(async()=>new BarcodeDetector({formats:['qr_code']}).detect(document.querySelector('img')).then(a=>a.map(x=>x.rawValue)));console.log('Page 9 QR:',JSON.stringify(codes));await b.close()}catch(e){console.error(e);process.exitCode=1}finally{server.close()}
});
