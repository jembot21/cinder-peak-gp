import {W,H} from './config.js';
export function makeTrack(data){
 const pts=data.points; const samples=[]; let length=0;
 for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],d=Math.hypot(b.x-a.x,b.y-a.y);for(let s=0;s<Math.max(8,Math.floor(d/18));s++){const t=s/Math.max(8,Math.floor(d/18));samples.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,seg:i});}length+=d;}
 return {...data,samples,length};
}
export function nearest(track,x,y){let best=0,dist=1e9;track.samples.forEach((p,i)=>{const d=(p.x-x)**2+(p.y-y)**2;if(d<dist){dist=d;best=i}});return {index:best,dist:Math.sqrt(dist),point:track.samples[best]};}
export function pointAt(track,t){const i=((Math.floor(t*track.samples.length)%track.samples.length)+track.samples.length)%track.samples.length;return track.samples[i]}
export function upcomingCorner(track,progress){
 const index=((progress%1+1)%1)*track.samples.length;
 return track.corners.map(c=>({...c,index:track.samples.findIndex(p=>p.seg===c.point)})).find(c=>c.index>index+1)||track.corners[0];
}
export function drawTrack(ctx,track){
 const pts=track.points;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 ctx.fillStyle=track.ground;ctx.fillRect(0,0,W,H);
 if(track.theme==='cinder'){ctx.fillStyle='#3a2023';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(80+i*145,90+(i%3)*210,55,0,7);ctx.fill();}ctx.fillStyle=track.lava;ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(640,335,110,0,7);ctx.fill();ctx.fillStyle='#171a1f';ctx.beginPath();ctx.arc(640,335,62,0,7);ctx.fill();}
 if(track.theme==='coral'){ctx.fillStyle='#28b8bb';ctx.fillRect(0,0,1280,80);ctx.fillStyle='#f6d89a';for(let i=0;i<18;i++){ctx.beginPath();ctx.arc(70+i*75,125+(i%2)*470,18,0,7);ctx.fill();}}
 if(track.theme==='neon'){ctx.fillStyle='#171b34';for(let i=0;i<16;i++){ctx.fillRect((i*113)%1200,100+(i%5)*110,80,16);ctx.fillStyle=i%2?'#15d5f2':'#ff39d7';ctx.fillRect((i*113)%1200,100+(i%5)*110,80,4);ctx.fillStyle='#171b34';}}
 if(track.theme==='harbour'){ctx.fillStyle='#245e70';ctx.fillRect(470,0,145,260);ctx.fillRect(730,200,550,230);ctx.strokeStyle='#87c4ca';ctx.lineWidth=2;for(let i=0;i<18;i++){ctx.beginPath();ctx.moveTo(750+i*28,240);ctx.lineTo(765+i*28,240);ctx.stroke();}for(let i=0;i<7;i++){ctx.fillStyle=i%2?'#bb7151':'#487e88';ctx.fillRect(710+i*58,365,46,24);}}
 if(track.theme==='canyon'){for(let i=0;i<18;i++){const x=(i*197)%1280,y=(i*139)%720;ctx.fillStyle=i%2?'#7b4e49':'#553c45';ctx.beginPath();ctx.ellipse(x,y,85,35,.35,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#b2755c';ctx.lineWidth=3;ctx.stroke();}}
 drawFestival(ctx,track);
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
// Deterministic route-aware scenery: no props on the racing surface, no random frames.
function drawFestival(ctx,track){
 const crowd=['#ffd779','#ef8e69','#77c7d0','#d7dfe8'];
 for(let y=22,row=0;y<720;y+=62,row++)for(let x=22,col=0;x<1280;x+=78,col++){
  if(nearest(track,x,y).dist<92)continue;
  const kind=(col+row*3)%7;
  // Remove the cover's obscured sign and keep the shared HUD callout strip sign-free.
  if(kind===5&&((x===412&&y===456)||(x+30>330&&x-30<950&&y+19>18&&y-20<128)))continue;
  ctx.save();ctx.translate(x,y);
  if(kind<2){
   ctx.fillStyle='#313d50';ctx.fillRect(-33,-20,66,40);
   for(let r=0;r<4;r++){ctx.fillStyle='#536074';ctx.fillRect(-32,-17+r*9,64,2);for(let n=0;n<12;n++){ctx.fillStyle=crowd[(n+r+col)%4];ctx.fillRect(-29+n*5,-14+r*9,2,3);}}
   ctx.fillStyle='#c35b46';ctx.fillRect(-35,-23,70,5);
  }else if(kind===2){
   ctx.fillStyle='#273244';ctx.fillRect(-29,-20,58,40);ctx.fillStyle='#b8c4ce';ctx.fillRect(-31,-22,62,7);
   for(let n=0;n<4;n++){ctx.fillStyle='#edb965';ctx.fillRect(-23+n*13,-6,9,5);ctx.fillStyle='#0e1828';ctx.fillRect(-23+n*13,4,9,14);}
   ctx.fillStyle='#f0b15d';ctx.font='bold 7px Arial';ctx.textAlign='center';ctx.fillText('CINDER / PIT',0,-12);
  }else if(kind===3){
   const glow=ctx.createRadialGradient(0,0,2,0,0,39);glow.addColorStop(0,'#ffb35d');glow.addColorStop(.4,track.lava);glow.addColorStop(1,'rgba(255,88,35,0)');ctx.fillStyle=glow;ctx.fillRect(-39,-39,78,78);ctx.fillStyle=track.lava;ctx.beginPath();ctx.ellipse(0,0,20,10,.4,0,Math.PI*2);ctx.fill();
  }else if(kind===4){
   ctx.fillStyle='#101722';ctx.fillRect(-20,-10,40,20);ctx.fillStyle=col%2?'#ce7051':'#698caa';ctx.fillRect(-24,-8,31,16);ctx.fillStyle='#d5dce0';ctx.fillRect(8,-8,13,16);ctx.fillStyle='#233448';ctx.fillRect(13,-6,6,12);ctx.fillStyle='#0c1019';for(const dx of [-15,15]){ctx.fillRect(dx,-12,6,4);ctx.fillRect(dx,8,6,4);}
  }else if(kind===5){
   ctx.strokeStyle='#8998a6';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-26,18);ctx.lineTo(-26,-15);ctx.moveTo(26,18);ctx.lineTo(26,-15);ctx.stroke();ctx.fillStyle='#dd704d';ctx.fillRect(-29,-19,58,17);ctx.font='bold 9px Arial';ctx.fillStyle='#fff2c8';ctx.textAlign='center';ctx.fillText('PEAK GP',0,-7);
  }else{
   ctx.strokeStyle='#758494';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,22);ctx.lineTo(0,-18);ctx.stroke();const glow=ctx.createRadialGradient(0,-18,2,0,-18,36);glow.addColorStop(0,'rgba(255,228,177,.32)');glow.addColorStop(1,'rgba(255,228,177,0)');ctx.fillStyle=glow;ctx.fillRect(-36,-54,72,72);ctx.fillStyle='#ffe9bc';for(let n=0;n<4;n++)ctx.fillRect(-14+n*8,-21,6,5);
  }
  ctx.restore();
 }
}
export function drawStartLine(ctx,track){const p=track.samples[0],q=track.samples[3],a=Math.atan2(q.y-p.y,q.x-p.x);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a);for(let i=-5;i<5;i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#f5f2e5':'#252735';ctx.fillRect(i*11,-48+j*48,11,48)}ctx.restore();}
