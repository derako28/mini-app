// Evens out the background of the mascot pictures so each melts into a flat page colour: node horoscope/art.mjs
import {createRequire} from 'module';import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'fs';import {dirname} from 'path';import {fileURLToPath} from 'url';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const D=dirname(fileURLToPath(import.meta.url));mkdirSync(D+'/img',{recursive:true});
const b=await chromium.launch({channel:'chromium',headless:true});
const files=readdirSync(D+'/art').filter(f=>/\.(png|webp|jpe?g)$/.test(f)).sort(),color={};
await Promise.all(files.map(async f=>{const p=await b.newPage(),src=`data:image/${f.split('.')[1]};base64,`+readFileSync(`${D}/art/${f}`).toString('base64');
 const r=await p.evaluate(async src=>{const i=new Image();i.src=src;await i.decode();const w=i.width,h=i.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(i,0,0);const im=g.getImageData(0,0,w,h),d=im.data;
  const basis=(x,y)=>[1,x,y,x*x,x*y,y*y],pts=[];for(let y=2;y<h-2;y+=5)for(let x=2;x<w-2;x+=5){const u=x/w,v=y/h;if((u<.07||u>.93)&&v<.68||v<.12||v>.93)pts.push([u,v,(y*w+x)*4])}
  const fit=k=>{const A=Array.from({length:6},()=>Array(7).fill(0));for(const[u,v,o]of pts){const q=basis(u,v);for(let a=0;a<6;a++){for(let e=0;e<6;e++)A[a][e]+=q[a]*q[e];A[a][6]+=q[a]*d[o+k]}}
   for(let a=0;a<6;a++){let m=a;for(let r=a;r<6;r++)if(Math.abs(A[r][a])>Math.abs(A[m][a]))m=r;[A[a],A[m]]=[A[m],A[a]];for(let r=0;r<6;r++)if(r!==a){const f=A[r][a]/A[a][a];for(let e=a;e<7;e++)A[r][e]-=f*A[a][e]}}return A.map((r,a)=>r[6]/r[a])};
  const co=[0,1,2].map(fit),t=[0,1,2].map(k=>Math.round(pts.reduce((s,p)=>s+d[p[2]+k],0)/pts.length));let far=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/w,v=y/h,q=basis(u,v),o=(y*w+x)*4,e=(z=>z*z*(3-2*z))(Math.min(1,u/.15,(1-u)/.07,v/.07,(1-v)/.07));for(let k=0;k<3;k++){const bg=q.reduce((s,z,n)=>s+z*co[k][n],0);let n=d[o+k]-bg;if(e===1)far=Math.max(far,Math.abs(t[k]-bg));if(Math.abs(n)<2.5)n*=.3;d[o+k]=t[k]+n*e}}
  g.putImageData(im,0,0);const W=Math.min(900,w),o=document.createElement('canvas');o.width=W;o.height=Math.round(h*W/w);const z=o.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(c,0,0,W,o.height);
  return{w,h,t:'#'+t.map(v=>v.toString(16).padStart(2,'0')).join(''),far:Math.round(far),url:o.toDataURL('image/webp',.9)}},src);
 const n=f.split('.')[0],buf=Buffer.from(r.url.split(',')[1],'base64');writeFileSync(`${D}/img/${n}.webp`,buf);color[n]=r.t;console.log(n,r.w,r.h,r.t,'shift',r.far,Math.round(buf.length/1024)+' KB')}));
writeFileSync(D+'/colors.json',JSON.stringify(color));
const p=await b.newPage({viewport:{width:2100,height:940}});const u=n=>`data:image/webp;base64,`+readFileSync(`${D}/img/${n}.webp`).toString('base64');
await p.setContent('<body style="margin:0;display:flex;flex-wrap:wrap">'+files.map(f=>f.split('.')[0]).map(n=>`<img src="${u(n)}" style="width:350px">`).join(''));await p.waitForTimeout(300);await p.screenshot({path:process.argv[2]});await b.close();
