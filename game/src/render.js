import {drawTrack,drawStartLine} from './track.js';import {drawHUD,drawCoverHUD,panel,text} from './hud.js';import {CARS,TRACKS} from './config.js';
export function renderRace(ctx,r){if(r.camera){ctx.save();ctx.translate(640,360);ctx.scale(r.camera.zoom,r.camera.zoom);ctx.translate(-r.camera.x,-r.camera.y);}drawTrack(ctx,r.track);drawStartLine(ctx,r.track);r.cars.forEach(c=>{c.marks.forEach(m=>{ctx.save();ctx.globalAlpha=Math.max(0,m.life);ctx.translate(m.x,m.y);ctx.rotate(m.a);ctx.fillStyle='#1a1b20';ctx.fillRect(-10,-3,20,6);ctx.restore()});c.smoke.forEach(s=>{ctx.save();ctx.globalAlpha=s.life*.45;ctx.fillStyle='#e5e9ed';ctx.beginPath();ctx.arc(s.x,s.y,4+(1-s.life)*7,0,7);ctx.fill();ctx.restore()});drawCar(ctx,c)});if(r.camera)ctx.restore();drawNames(ctx,r);if(r.countdown>0&&!r.cinematic){const n=Math.ceil(r.countdown);panel(ctx,495,260,290,150,.72);text(ctx,n>0?String(n):'GO!',640,350,86,n===1?'#ffcf45':'#fff','center','900');for(let i=0;i<3;i++){ctx.fillStyle=i<n?'#e74343':'#55ef8a';ctx.beginPath();ctx.arc(560+i*80,285,14,0,7);ctx.fill();}}if(r.cinematic)drawCoverHUD(ctx,r);else drawHUD(ctx,r);}
function drawNames(ctx,r){
 const occupied=[];
 r.cars.forEach(c=>{const zoom=r.camera?.zoom||1,x=r.camera?(c.x-r.camera.x)*zoom+640:c.x,cy=r.camera?(c.y-r.camera.y)*zoom+360:c.y;
  if(x<35||x>1245||cy<0||cy>700)return;
  let y=cy-22*zoom;
  while(occupied.some(p=>Math.abs(p.x-x)<80&&Math.abs(p.y-y)<21))y-=22;
  occupied.push({x,y});ctx.strokeStyle='#9aa9b988';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,cy-14*zoom);ctx.lineTo(x,y+4);ctx.stroke();panel(ctx,x-34,y-14,68,19,.85);text(ctx,c.driver,x,y,11,c.player?'#ffdb55':c.spec.color,'center');
 });
}
function drawCar(ctx,c){
 ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angle);
 const polygon=points=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();};
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(1,2,26,14,0,0,Math.PI*2);ctx.fill();
 if(c.streak){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;[[-7,12],[-2.5,18],[2.5,15],[7,22]].forEach(([y,length])=>{ctx.beginPath();ctx.moveTo(-22,y);ctx.lineTo(-22-length,y);ctx.stroke();});}
 ctx.fillStyle='#0b0d12';[[11,-14],[11,9],[-13,-14],[-13,9]].forEach(([x,y])=>{ctx.beginPath();ctx.roundRect(x,y,9,5,1.5);ctx.fill();});
 const bodies={
  wedge:[[-24,-11],[-11,-12],[14,-9],[25,-4],[25,4],[14,9],[-11,12],[-24,11]],
  shark:[[-24,-5],[-21,-8],[-15,-10],[-7,-11],[4,-10.5],[14,-9],[21,-6],[24,-3],[25,0],[24,3],[21,6],[14,9],[4,10.5],[-7,11],[-15,10],[-21,8],[-24,5]],
  muscle:[[-24,-11],[-20,-12],[16,-12],[23,-9],[24,-7],[24,7],[23,9],[16,12],[-20,12],[-24,11]],
  arrow:[[-24,-8],[-15,-10],[-4,-8],[15,-6],[25,0],[15,6],[-4,8],[-15,10],[-24,8]],
  tourer:[[-25,-10],[-18,-12],[8,-12],[23,-8],[25,-4],[25,4],[23,8],[8,12],[-18,12],[-25,10]],
  prototype:[[-26,-12],[-10,-12],[2,-7],[19,-11],[26,-8],[26,8],[19,11],[2,7],[-10,12],[-26,12]]
 };
 ctx.save();ctx.shadowColor=c.boosting?'#ff7a22':'transparent';ctx.shadowBlur=c.boosting?24:0;
 polygon(bodies[c.spec.shape]);ctx.fillStyle=c.spec.color;ctx.fill();ctx.restore();
 ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1.5;ctx.stroke();
 ctx.save();ctx.scale(.94,.94);polygon(bodies[c.spec.shape]);ctx.fillStyle='rgba(255,255,255,.08)';ctx.fill();ctx.restore();
 ctx.save();ctx.globalAlpha=.85;ctx.fillStyle=c.spec.accent;ctx.fillRect(-20,-3.4,41,2.2);ctx.fillRect(-20,1.2,41,2.2);ctx.restore();
 ctx.save();ctx.globalAlpha=.9;ctx.fillStyle='#ff3b30';ctx.fillRect(-23,c.spec.shape==='arrow'?-5:-7,2.5,c.spec.shape==='arrow'?10:14);ctx.restore();
 ctx.fillStyle='#0d1420';polygon([[-9,-5],[-3,-6],[-3,6],[-9,5]]);ctx.fill();
 ctx.fillStyle=c.spec.accent;ctx.fillRect(-3,-6,7,12);
 ctx.fillStyle='#16202f';polygon([[4,-6],[10,-3.5],[10,3.5],[4,6]]);ctx.fill();
 ctx.strokeStyle='rgba(160,210,240,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(5,-4);ctx.lineTo(9,-1);ctx.stroke();
 if(c.spec.shape!=='wedge'){
  const span={shark:10,muscle:12,arrow:14,tourer:12,prototype:15}[c.spec.shape];ctx.fillStyle='#141824';
  ctx.fillRect(-22,-span+2,3,3);ctx.fillRect(-22,span-5,3,3);ctx.fillRect(-25,-span,5,span*2);
 }
 ctx.save();ctx.globalAlpha=.95;ctx.fillStyle='#ffeebb';ctx.fillRect(19,-7,4,3);ctx.fillRect(19,4,4,3);ctx.restore();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#141824';ctx.font='bold 11px Arial';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(String(c.index+1),0,4);
 ctx.fillRect(8,-12.5,3,2.5);ctx.fillRect(8,10,3,2.5);
 if(c.boosting){
  ctx.fillStyle='#ffb21c';polygon([[-19,-5],[-36,0],[-19,5]]);ctx.fill();
  ctx.fillStyle='#ffe9a8';polygon([[-19,-2.5],[-28,0],[-19,2.5]]);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-38,-9);ctx.lineTo(-28,-9);ctx.moveTo(-39,10);ctx.lineTo(-28,10);ctx.stroke();
 }
 ctx.restore();
}
export function renderMenu(ctx,mode,selected,track,meta={}){ctx.fillStyle='#0a0e18';ctx.fillRect(0,0,1280,720);
 text(ctx,`${TRACKS.length} TRACKS · ${CARS.length} GT CARS · 8-CAR FIELD · 3-RACE CUP`,78,650,18,'#cfe3ee');
 if(mode==='select'||mode==='end'){if(mode==='select')drawSelect(ctx,selected,track);else drawResults(ctx,meta);text(ctx,'ENTER — CONTINUE',1240,685,15,'#c4d4df','right');return;}
 ctx.fillStyle='#f15a42';ctx.beginPath();ctx.arc(1040,130,250,0,7);ctx.fill();ctx.fillStyle='#171d2c';ctx.beginPath();ctx.arc(1040,130,190,0,7);ctx.fill();text(ctx,'CINDER',78,150,92,'#ff6a45','left','900');text(ctx,'PEAK GP',78,235,92,'#f7d35d','left','900');text(ctx,'VOLCANIC CIRCUIT GRAND PRIX',84,274,18,'#a8bfd0');panel(ctx,78,340,370,260,.9);text(ctx,mode==='garage'?'GARAGE / UPGRADES':mode==='standings'?'CHAMPIONSHIP STANDINGS':mode==='champion'?'CHAMPION':'RACE THE ELEMENTS',105,380,18,'#8ea4bd');text(ctx,'ENTER  START   •   ARROWS / WASD DRIVE',105,545,14,'#c4d4df');text(ctx,'SPACE / SHIFT NITRO   •   CTRL DRIFT',105,570,14,'#c4d4df');text(ctx,mode==='menu'?'CHAMPIONSHIP     QUICK RACE':'RETURN TO RACE',105,450,24,'#fff','left','800');if(mode==='garage')drawGarage(ctx,meta);if(mode==='standings')drawStandings(ctx,meta);if(mode==='champion')drawChampion(ctx,meta);}
function drawSelect(ctx,selected,track){text(ctx,`CAR SELECT / ${CARS.length} GT CARS`,40,72,32,'#fff','left','900');text(ctx,'← → CAR   /   ↑ ↓ TRACK',1240,70,16,'#ff8c65','right');CARS.forEach((c,i)=>{const x=40+i*202,y=110;panel(ctx,x,y,190,240,i===selected.car?.92:.52);text(ctx,c.name,x+14,y+34,22,i===selected.car?'#ffdc59':'#fff');text(ctx,c.desc,x+14,y+57,11,'#a7c3d1');ctx.save();ctx.translate(x+95,y+103);ctx.scale(2.8,2.8);drawCar(ctx,{spec:c,index:i,x:0,y:0,angle:0,boosting:false});ctx.restore();[['SPEED',c.speed],['GRIP',c.grip],['BOOST',c.boost]].forEach((a,j)=>{text(ctx,a[0],x+14,y+165+j*19,11,'#8ea4bd');ctx.fillStyle='#263346';ctx.fillRect(x+65,y+157+j*19,83,10);ctx.fillStyle=c.color;ctx.fillRect(x+65,y+157+j*19,83*a[1]/10,10);text(ctx,a[1].toFixed(1),x+156,y+167+j*19,15,'#fff','left','800');});});
 text(ctx,`${TRACKS.length} TRACKS / 8 NAMED CORNERS EACH / 3-RACE CUP`,40,394,18,'#ff8c65');TRACKS.forEach((t,i)=>{const x=40+i*242,y=416;panel(ctx,x,y,230,220,t.id===track.id?.92:.52);drawTrackPreview(ctx,t,x+14,y+18,202,130);text(ctx,t.name,x+14,y+179,19,t.id===track.id?'#ffdc59':'#fff');text(ctx,'3 LAPS / 8 CORNERS',x+14,y+204,13,'#a8bfd0');});}
function drawTrackPreview(ctx,track,x,y,w,h){const pts=track.points,minX=Math.min(...pts.map(p=>p.x)),maxX=Math.max(...pts.map(p=>p.x)),minY=Math.min(...pts.map(p=>p.y)),maxY=Math.max(...pts.map(p=>p.y)),scale=Math.min((w-12)/(maxX-minX),(h-12)/(maxY-minY));ctx.save();ctx.translate(x+(w-(maxX-minX)*scale)/2,y+(h-(maxY-minY)*scale)/2);ctx.scale(scale,scale);ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x-minX,p.y-minY):ctx.moveTo(p.x-minX,p.y-minY));ctx.closePath();ctx.lineJoin='round';ctx.strokeStyle=track.lava;ctx.lineWidth=12/scale;ctx.stroke();ctx.strokeStyle='#a8bfd0';ctx.lineWidth=3/scale;ctx.stroke();ctx.restore();}
function drawGarage(ctx,meta){text(ctx,'PRIZE COINS',610,95,18,'#f7d35d');text(ctx,`${meta.coins||420}¢`,610,132,42,'#fff');[['ENGINE','engine'],['GRIP','grip'],['NITRO','nitro']].forEach((a,i)=>{const y=190+i*95;text(ctx,a[0],610,y,19,'#fff');for(let k=0;k<5;k++){ctx.fillStyle=k<(meta.upgrades?.[a[1]]||0)?'#ffb735':'#283348';ctx.fillRect(720+k*38,y-17,28,22);}});text(ctx,'UPGRADE WITH 100¢  •  ENTER TO ROLL OUT',610,515,16,'#a8bfd0');}
function drawStandings(ctx,meta){text(ctx,'DRIVER',610,95,15,'#8ea4bd');text(ctx,'POINTS',1080,95,15,'#8ea4bd');(meta.standings||[]).forEach((d,i)=>{text(ctx,`${i+1}`,610,135+i*35,18,i===0?'#f7d35d':'#fff');text(ctx,d.name,650,135+i*35,19,'#fff');text(ctx,String(d.points||0),1110,135+i*35,19,'#f7d35d');});}
function drawResults(ctx,meta){text(ctx,'CHEQUERED FLAG',40,75,38,'#f7d35d','left','900');text(ctx,'RACE 3 OF 3 · CUP DECIDED BY 4 POINTS',40,102,15,'#a8c4d1');panel(ctx,40,110,1200,530,.9);text(ctx,'RACE RESULTS',64,151,18,'#8ea4bd');[['POS',90,'center'],['DRIVER',160,'left'],['TIME',540,'right'],['PTS',690,'right']].forEach(([label,x,align])=>text(ctx,label,x,186,14,'#8ea4bd',align));
 (meta.results||[]).forEach((d,i)=>{const y=229+i*46,color=(d.driver||d.name)==='YOU'?'#ffdc59':'#fff';if(i%2===0){ctx.fillStyle='#172031';ctx.fillRect(64,y-27,656,40);}text(ctx,String(d.place||i+1),90,y,20,color,'center');text(ctx,d.driver||d.name,160,y,20,color);text(ctx,`${Number(d.finish).toFixed(2)}s`,540,y,20,'#a8c4d1','right');text(ctx,String(d.points||0),690,y,20,'#f7d35d','right');});
 panel(ctx,760,134,456,218,.7);text(ctx,'CHAMPIONSHIP STANDINGS',784,169,20,'#8ea4bd');[...(meta.standings||[])].sort((a,b)=>b.points-a.points).slice(0,4).forEach((d,i)=>{const y=209+i*37;colorRow(ctx,d,i,y);});
 panel(ctx,760,374,456,242,.7);text(ctx,'GARAGE UPGRADES',784,411,20,'#58dbca');[['ENGINE','engine'],['GRIP','grip'],['NITRO','nitro']].forEach(([label,key],i)=>{const y=458+i*61,level=meta.upgrades?.[key]||0;text(ctx,`${label} · LV ${level}`,784,y,18,'#fff');for(let k=0;k<5;k++){ctx.fillStyle=k<level?'#ffb735':'#283348';ctx.fillRect(925+k*48,y-19,34,23);}});
 if(meta.dossier){[['BEST LAP',`${meta.dossier.bestLap}s`],['TOP SPEED',`${meta.dossier.topSpeed} KM/H`],['OVERTAKES',String(meta.dossier.overtakes)],['NITRO BURNS',String(meta.dossier.nitro)]].forEach(([label,value],i)=>{const x=64+i*164;text(ctx,label,x,562,13,'#8ea4bd');text(ctx,value,x,598,30,'#fff','left','900');});}
}
function colorRow(ctx,d,i,y){const color=d.name==='YOU'?'#ffdc59':'#fff';text(ctx,String(i+1),784,y,18,'#8ea4bd');text(ctx,d.name,824,y,18,color);text(ctx,`${d.points||0} PTS`,1192,y,18,color,'right');}
function drawChampion(ctx,meta){text(ctx,'CHAMPION OF THE PEAK',610,105,34,'#f7d35d');text(ctx,'YOU',610,190,86,'#fff','left','900');text(ctx,'CINDER PEAK  •  CORAL COAST  •  NEON DOCKS',610,245,18,'#a8c4d1');text(ctx,'3 WINS   /   30 POINTS',610,310,25,'#58dbca');text(ctx,'PRESS ENTER FOR ANOTHER RUN',610,500,18,'#fff');}
