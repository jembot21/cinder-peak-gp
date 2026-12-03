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
 if(track.theme==='cinder'){drawCinderBackdrop(ctx,track);drawCinderTrackside(ctx,track);}
 path(ctx,pts);ctx.strokeStyle='#d64447';ctx.lineWidth=112;ctx.stroke();path(ctx,pts);ctx.strokeStyle=track.road;ctx.lineWidth=96;ctx.stroke();
 path(ctx,pts);ctx.setLineDash([18,18]);ctx.strokeStyle='#f4e9cf';ctx.lineWidth=8;ctx.stroke();ctx.setLineDash([]);
 // kerb blocks along centreline
 for(let i=0;i<track.samples.length;i+=5){const p=track.samples[i],q=track.samples[(i+1)%track.samples.length],a=Math.atan2(q.y-p.y,q.x-p.x);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);ctx.fillStyle=(i/5|0)%2?'#f5f0df':'#d83b46';ctx.fillRect(-10,-58,20,16);ctx.fillRect(-10,42,20,16);ctx.restore();}
 // dressing: tyres, cones, palms, containers
 for(let i=0;i<14;i++){const p=track.samples[(i*31+12)%track.samples.length];ctx.fillStyle=i%3?'#202936':'#f28c38';ctx.beginPath();ctx.arc(p.x+((i%2)*2-1)*72,p.y+((i%3)-1)*65,10,0,7);ctx.fill();}
 ctx.restore();
}
function drawCinderBackdrop(ctx,track){
 const buildings=[[52,120,54,38],[48,300,62,44],[50,470,58,40],[300,58,66,40],[520,46,58,36],[760,54,70,42],[1010,58,60,38],[1195,110,56,44],[120,672,64,36],[310,685,58,34],[560,672,66,38],[900,665,62,36],[1150,662,70,40],[1215,300,58,42],[1225,480,54,38],[855,330,64,40],[905,395,52,34],[410,462,56,36]];
 buildings.forEach(([x,y,w,h],index)=>{
  ctx.fillStyle='#1d2434';ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,3);ctx.fill();
  ctx.fillStyle='#2c3648';ctx.fillRect(x-w/2,y-h/2,w,3);
  for(let bx=0;bx<Math.floor(w/9);bx++)for(let by=0;by<4;by++){
   ctx.fillStyle=(bx*7+by*3+index)%5<2?'rgba(255,212,137,.85)':'#12161f';
   ctx.fillRect(x-w/2+5+bx*9,y-h/2+7+by*8,3,4);
  }
  if(index%4===0){ctx.strokeStyle='#2c3648';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y-h/2);ctx.lineTo(x,y-h/2-10);ctx.stroke();ctx.fillStyle='#ff5147';ctx.beginPath();ctx.arc(x,y-h/2-11,2,0,Math.PI*2);ctx.fill();}
 });
 const px=345,py=345;ctx.fillStyle='#232b3a';ctx.fillRect(px-66,py-20,132,40);ctx.fillStyle='#f04d25';ctx.fillRect(px-66,py-20,132,6);
 for(let i=0;i<4;i++){ctx.fillStyle='#39445a';ctx.fillRect(px-57+i*31,py+1,24,20);}
 ctx.fillStyle='#ffd489';for(let i=0;i<8;i++)ctx.fillRect(px-55+i*15,py-13,8,5);
}
function drawCinderTrackside(ctx,track){
 const gx=150,gy=632;ctx.save();ctx.translate(gx,gy);ctx.rotate(.41);
 ctx.fillStyle='#262e40';ctx.fillRect(-62,-18,124,36);
 const crowd=['#e8b04b','#d96f4e','#9db1c8','#e5e9ed'];
 for(let row=0;row<4;row++)for(let i=0;i<25;i++){ctx.fillStyle=crowd[(i+row)%4];ctx.beginPath();ctx.arc(-57+i*5,-13+row*9,1.5,0,Math.PI*2);ctx.fill();}
 ctx.fillStyle='#39445a';ctx.fillRect(-66,-29,132,6);ctx.fillRect(-54,-23,4,23);ctx.fillRect(50,-23,4,23);ctx.restore();
 for(let i=0;i<track.samples.length;i+=9){
  const p=track.samples[i],q=track.samples[(i+1)%track.samples.length],a=Math.atan2(q.y-p.y,q.x-p.x),side=(i/9|0)%2? -1:1;
  const x=p.x-Math.sin(a)*92*side,y=p.y+Math.cos(a)*92*side;
  ctx.fillStyle='rgba(255,190,100,.16)';ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffca7a';ctx.beginPath();ctx.arc(x,y,3.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#12161f';ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill();
 }
}
function path(ctx,pts){ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<=pts.length;i++)ctx.lineTo(pts[i%pts.length].x,pts[i%pts.length].y);ctx.closePath();}
export function drawStartLine(ctx,track){const p=track.samples[0],q=track.samples[3],a=Math.atan2(q.y-p.y,q.x-p.x);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);for(let i=-5;i<5;i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#f5f2e5':'#252735';ctx.fillRect(i*11,-48+j*48,11,48)}ctx.restore();}
