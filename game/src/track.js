import {W,H} from './config.js';
export function makeTrack(data){
 const pts=data.points; const samples=[]; let length=0;
 for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],d=Math.hypot(b.x-a.x,b.y-a.y);for(let s=0;s<Math.max(8,Math.floor(d/18));s++){const t=s/Math.max(8,Math.floor(d/18));samples.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,seg:i});}length+=d;}
 return {...data,samples,length};
}
export function nearest(track,x,y){let best=0,dist=1e9;track.samples.forEach((p,i)=>{const d=(p.x-x)**2+(p.y-y)**2;if(d<dist){dist=d;best=i}});return {index:best,dist:Math.sqrt(dist),point:track.samples[best]};}
export function pointAt(track,t){const i=((Math.floor(t*track.samples.length)%track.samples.length)+track.samples.length)%track.samples.length;return track.samples[i]}
export function drawTrack(ctx,track){
 const pts=track.points;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 ctx.fillStyle=track.ground;ctx.fillRect(0,0,W,H);
 if(track.theme==='cinder'){ctx.fillStyle='#3a2023';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(80+i*145,90+(i%3)*210,55,0,7);ctx.fill();}ctx.fillStyle=track.lava;ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(640,335,110,0,7);ctx.fill();ctx.fillStyle='#171a1f';ctx.beginPath();ctx.arc(640,335,62,0,7);ctx.fill();}
 if(track.theme==='coral'){ctx.fillStyle='#28b8bb';ctx.fillRect(0,0,1280,80);ctx.fillStyle='#f6d89a';for(let i=0;i<18;i++){ctx.beginPath();ctx.arc(70+i*75,125+(i%2)*470,18,0,7);ctx.fill();}}
 if(track.theme==='neon'){ctx.fillStyle='#171b34';for(let i=0;i<16;i++){ctx.fillRect((i*113)%1200,100+(i%5)*110,80,16);ctx.fillStyle=i%2?'#15d5f2':'#ff39d7';ctx.fillRect((i*113)%1200,100+(i%5)*110,80,4);ctx.fillStyle='#171b34';}}
 path(ctx,pts);ctx.strokeStyle='#d64447';ctx.lineWidth=112;ctx.stroke();path(ctx,pts);ctx.strokeStyle=track.road;ctx.lineWidth=96;ctx.stroke();
 path(ctx,pts);ctx.setLineDash([18,18]);ctx.strokeStyle='#f4e9cf';ctx.lineWidth=8;ctx.stroke();ctx.setLineDash([]);
 // kerb blocks along centreline
 for(let i=0;i<track.samples.length;i+=5){const p=track.samples[i],q=track.samples[(i+1)%track.samples.length],a=Math.atan2(q.y-p.y,q.x-p.x);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);ctx.fillStyle=(i/5|0)%2?'#f5f0df':'#d83b46';ctx.fillRect(-10,-58,20,16);ctx.fillRect(-10,42,20,16);ctx.restore();}
 // dressing: tyres, cones, palms, containers
 for(let i=0;i<14;i++){const p=track.samples[(i*31+12)%track.samples.length];ctx.fillStyle=i%3?'#202936':'#f28c38';ctx.beginPath();ctx.arc(p.x+((i%2)*2-1)*72,p.y+((i%3)-1)*65,10,0,7);ctx.fill();}
 ctx.restore();
}
function path(ctx,pts){ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<=pts.length;i++)ctx.lineTo(pts[i%pts.length].x,pts[i%pts.length].y);ctx.closePath();}
export function drawStartLine(ctx,track){const p=track.samples[0],q=track.samples[3],a=Math.atan2(q.y-p.y,q.x-p.x);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);for(let i=-5;i<5;i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#f5f2e5':'#252735';ctx.fillRect(i*11,-48+j*48,11,48)}ctx.restore();}
