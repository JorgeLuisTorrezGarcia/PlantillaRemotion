import http from 'node:http';
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import path from 'node:path';
import {chromium} from 'playwright-core';
const root=process.cwd();
const server=http.createServer(async(req,res)=>{
  const p=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));
  if(!p.startsWith(root+path.sep)){res.writeHead(403).end();return}
  try{res.setHeader('content-type',p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':'application/octet-stream');res.end(await readFile(p))}catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage();
 page.on('pageerror',console.error);
 await page.goto('http://127.0.0.1:'+server.address().port+'/scripts/avatar.html');
 await page.waitForFunction(()=>window.ready,{},{timeout:90000});
 await mkdir('public/avatar',{recursive:true});
 for(let i=0;i<25;i++){
   const yaw=(i-12)*2*Math.PI/180;
   const png=await page.evaluate(([y,p])=>window.pose(y,p),[yaw,-.035]);
   await writeFile('public/avatar/'+String(i).padStart(2,'0')+'.png',Buffer.from(png,'base64'));
 }
} finally {await browser?.close();server.close()}
