const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
 const page=await browser.newPage();
 console.log('BarcodeDetector:',await page.evaluate(()=>typeof BarcodeDetector));
 for(const n of [9,10]){
   await page.goto(pathToFileURL(require('node:path').resolve(`work/pdf-hi/p${n}-${n}.png`)).href);
   const result=await page.evaluate(async()=>{const img=document.querySelector('img');if(!img)return {err:'image unavailable'};const detector=new BarcodeDetector({formats:['qr_code']});return await detector.detect(img).then(a=>a.map(x=>x.rawValue))});
   console.log(n,JSON.stringify(result));
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
