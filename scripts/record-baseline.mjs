import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {duration} from '../src/timeline/scenes.mjs';
const fps=15;
await mkdir('out',{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:720,height:1280},deviceScaleFactor:1});
const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0','-an','-vf','fps=30','-c:v','libx264','-preset','fast','-threads','2','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart','out/Swiggy-Phase-1-Review.mp4'],{stdio:['pipe','inherit','inherit']});
const finish=once(ff,'exit');
try{
 await page.goto(pathToFileURL(process.cwd()+'/dist/index.html').href+'?view=original&record=1');
 await page.waitForFunction(()=>!!window.demo);
 for(let frame=0;frame<=Math.ceil(duration/1000*fps);frame++){
   await page.evaluate(t=>new Promise(resolve=>{window.demo.seek(t);requestAnimationFrame(()=>requestAnimationFrame(resolve))}),frame*1000/fps);
   const src=await page.screenshot({type:'jpeg',quality:84,timeout:5000});
   if(!ff.stdin.write(src)) await once(ff.stdin,'drain');
 }
 ff.stdin.end(); const [code]=await finish;if(code!==0)throw new Error('ffmpeg exited '+code);
}finally{if(!ff.stdin.writableEnded)ff.stdin.end();await browser.close();}
