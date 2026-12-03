import {raceStandings} from './race.js';
import {upcomingCorner} from './track.js';
import {CARS,TRACKS} from './config.js';
export const speedKmh=speed=>Math.round(speed*.73);
export function text(ctx,s,x,y,size=18,color='#fff',align='left',weight='700'){ctx.fillStyle=color;ctx.font=`${weight} ${size}px Arial`;ctx.textAlign=align;ctx.fillText(s,x,y);}
export function panel(ctx,x,y,w,h,alpha=.82){ctx.fillStyle=`rgba(8,12,23,${alpha})`;ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(255,255,255,.16)';ctx.strokeRect(x,y,w,h);}
export function drawHUD(ctx,r){const p=r.cars[7],standings=raceStandings(r),pos=standings.find(row=>row.car===p).place;
 panel(ctx,20,18,210,92);text(ctx,'POS',38,48,16,'#8ea4bd');text(ctx,`${pos}/8`,38,91,45,'#fff','left','900');text(ctx,`LAP ${Math.min(3,p.lap+1)}/3`,150,48,16,'#8ea4bd');text(ctx,format(r.time),150,81,24,'#fff','left','800');
 panel(ctx,750,600,255,92);text(ctx,'SPEED',770,628,14,'#8ea4bd');text(ctx,`${speedKmh(p.speed).toString().padStart(3,'0')} KM/H`,770,666,31,p.boosting?'#ffb632':'#fff','left','900');ctx.fillStyle='#273244';ctx.fillRect(770,675,210,8);ctx.fillStyle=p.boosting?'#ff842d':'#43d6ef';ctx.fillRect(770,675,210*Math.min(1,p.speed/(p.spec.speed*39)),8);
 panel(ctx,1020,600,240,92);text(ctx,'NITRO',1040,629,14,'#8ea4bd');ctx.fillStyle='#263247';ctx.fillRect(1040,647,190,16);ctx.fillStyle='#ff982d';ctx.fillRect(1040,647,190*p.nitro/100,16);text(ctx,p.boosting?'BURN!':'SPACE / SHIFT',1040,680,13,p.boosting?'#ff982d':'#9db1c8');
 drawTower(ctx,r);drawEvent(ctx,r);drawNext(ctx,r,330,132);
 drawMap(ctx,r,20,585,210,112);if(Math.abs(p.speed)<1)text(ctx,'GET MOVING',250,690,14,'#ffdb55');
}
export function drawCoverHUD(ctx,r){
 const player=r.cars[7],{place,gap}=raceStandings(r).find(row=>row.car===player),lap=Math.min(3,player.lap+1);
 panel(ctx,20,18,270,120);text(ctx,'POS',38,44,15,'#8ea4bd');text(ctx,`${place}/8`,38,103,56,'#fff','left','900');text(ctx,`LAP ${lap}/3`,156,64,24,'#fff','left','800');text(ctx,lap===3?'FINAL LAP':'CHASE THE PACK',156,94,14,'#ff982d');text(ctx,`FIELD +${raceStandings(r).at(-1).gap.toFixed(2)}s`,156,120,13,'#9db1c8');
 drawTower(ctx,r);drawEvent(ctx,r);drawNext(ctx,r,330,160);
 panel(ctx,900,470,360,120);text(ctx,'SPEED',920,495,15,'#8ea4bd');text(ctx,'GEAR 6',1240,495,15,'#ffd23f','right','800');text(ctx,`${speedKmh(player.speed)} KM/H`,920,549,54,player.boosting?'#ffb632':'#fff','left','900');text(ctx,'RPM',920,571,12,'#8ea4bd');ctx.fillStyle='#263247';ctx.fillRect(974,561,266,10);ctx.fillStyle='#e74343';ctx.fillRect(974,561,266*0.82,10);text(ctx,'NITRO',920,591,12,'#8ea4bd');ctx.fillStyle='#263247';ctx.fillRect(974,581,266,10);ctx.fillStyle='#ff982d';ctx.fillRect(974,581,266*player.nitro/100,10);
 ctx.fillStyle='rgba(6,9,17,0.88)';ctx.fillRect(0,594,1280,34);text(ctx,`RIVAL WATCH — ${raceStandings(r)[0].car.driver} LEADS · GAP ${gap===null?'0.00':gap.toFixed(2)}s · NEXT: ${upcomingCorner(r.track,player.progress).name}`,640,617,16,'#e8f2fa','center','800');
 ctx.fillStyle='rgba(6,9,17,0.92)';ctx.fillRect(0,628,1280,92);ctx.strokeStyle='#ffd23f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,628);ctx.lineTo(1280,628);ctx.stroke();
 text(ctx,'ONE RULE: DRIFT THE FIGURE-8 CROSSOVER — NITRO PAYS ON THE STRAIGHT',640,666,23,'#ffd23f','center','900');text(ctx,`${TRACKS.length} TRACKS · ${CARS.length} CARS · 8-CAR FIELD · 3-RACE CUP · GARAGE UPGRADES`,640,696,16,'#cfe3ee','center');
}
function drawTower(ctx,r){
 panel(ctx,1010,18,250,258,.92);text(ctx,'LIVE / RUNNING ORDER',1026,43,14,'#ffcf68');
 raceStandings(r).forEach(({car,place,gap},i)=>{const y=70+i*26,change=r.rankChanges?.[car.index];
  if(car.player){ctx.fillStyle='rgba(255,205,67,.13)';ctx.fillRect(1018,y-18,234,24);}
  text(ctx,String(place).padStart(2,'0'),1026,y,14,car.player?'#ffdc59':'#92a9bb');
  ctx.fillStyle=car.spec.color;ctx.fillRect(1053,y-12,3,14);text(ctx,car.driver,1064,y,14,car.player?'#ffdc59':'#fff');
  const delta=change&&change.until>r.time?change.delta:0;
  text(ctx,delta?`${delta>0?'▲':'▼'}${Math.abs(delta)}`:'·',1153,y,11,delta>0?'#70edb1':delta<0?'#ff8c78':'#6a8194','right');
  text(ctx,`+${(gap||0).toFixed(2)}s`,1246,y,12,car.player?'#ffdc59':'#b4c7d4','right');
 });text(ctx,'GAPS TO LEADER  /  SECONDS',1026,264,10,'#8198ac');
}
function drawNext(ctx,r,x,y){panel(ctx,x,y-23,350,34,.86);text(ctx,`NEXT: ${upcomingCorner(r.track,r.cars[7].progress).name}`,x+14,y,16,'#fbd281');}
function drawEvent(ctx,r){
 if(!r.event||r.event.until<=r.time)return;
 const {label,points}=r.event,y=r.cinematic?52:18;
 panel(ctx,330,y,620,76,.94);ctx.fillStyle='#ffbb42';ctx.fillRect(330,y,5,76);
 text(ctx,label,350,y+34,31,'#ffe4a1','left','900');text(ctx,points?`+${points}`:'',930,y+34,28,'#fff','right','900');
 text(ctx,`STYLE POINTS ${r.stylePoints||0}  /  KEEP THE PRESSURE ON`,350,y+59,12,'#a9bfcd');
}
function drawMap(ctx,r,x,y,w,h){panel(ctx,x,y,w,h,.75);const pts=r.track.points;const minX=100,maxX=1150,minY=80,maxY=650;ctx.save();ctx.translate(x+10,y+10);ctx.scale((w-20)/(maxX-minX),(h-20)/(maxY-minY));ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x-minX,p.y-minY):ctx.moveTo(p.x-minX,p.y-minY));ctx.closePath();ctx.strokeStyle='#687184';ctx.lineWidth=18;ctx.stroke();r.cars.forEach(c=>{ctx.fillStyle=c.player?'#ffe45b':c.spec.color;ctx.beginPath();ctx.arc(c.x-minX,c.y-minY,14,0,7);ctx.fill()});ctx.restore();}
function format(s){return `${Math.floor(s/60)}:${(s%60).toFixed(2).padStart(5,'0')}`}
export {format};
