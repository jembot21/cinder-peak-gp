import {raceStandings} from './race.js';
export const speedKmh=speed=>Math.round(speed*.73);
export function text(ctx,s,x,y,size=18,color='#fff',align='left',weight='700'){ctx.fillStyle=color;ctx.font=`${weight} ${size}px Arial`;ctx.textAlign=align;ctx.fillText(s,x,y);}
export function panel(ctx,x,y,w,h,alpha=.82){ctx.fillStyle=`rgba(8,12,23,${alpha})`;ctx.fillRect(x,y,w,h);ctx.strokeStyle='rgba(255,255,255,.16)';ctx.strokeRect(x,y,w,h);}
export function drawHUD(ctx,r){const p=r.cars[7],standings=raceStandings(r),pos=standings.find(row=>row.car===p).place;panel(ctx,20,18,210,92);text(ctx,'POS',38,48,16,'#8ea4bd');text(ctx,`${pos}/8`,38,91,45,'#fff','left','900');text(ctx,`LAP ${Math.min(3,p.lap+1)}/3`,150,48,16,'#8ea4bd');text(ctx,format(r.time),150,81,24,'#fff','left','800');panel(ctx,250,18,255,92);text(ctx,'SPEED',270,46,14,'#8ea4bd');text(ctx,`${speedKmh(p.speed).toString().padStart(3,'0')} KM/H`,270,84,31,p.boosting?'#ffb632':'#fff','left','900');ctx.fillStyle='#273244';ctx.fillRect(270,93,210,8);ctx.fillStyle=p.boosting?'#ff842d':'#43d6ef';ctx.fillRect(270,93,210*Math.min(1,p.speed/(p.spec.speed*39)),8);panel(ctx,520,18,215,92);text(ctx,'NITRO',540,47,14,'#8ea4bd');ctx.fillStyle='#263247';ctx.fillRect(540,65,170,16);ctx.fillStyle='#ff982d';ctx.fillRect(540,65,170*p.nitro/100,16);text(ctx,p.boosting?'BURN!':'SPACE / SHIFT',540,98,13,p.boosting?'#ff982d':'#9db1c8');
 panel(ctx,1015,18,245,230);text(ctx,'RUNNING ORDER',1032,45,14,'#8ea4bd');standings.forEach(({car:c,place,gap},i)=>{const y=68+i*20;text(ctx,String(place),1032,y,14,c.player?'#ffdb55':'#8ea4bd');text(ctx,c.driver,1055,y,14,c.player?'#ffdb55':'#fff');text(ctx,gap===null?'—':`+${gap.toFixed(2)}s`,1244,y,12,'#9aaabe','right');});
 drawMap(ctx,r,20,585,210,112);if(Math.abs(p.speed)<1)text(ctx,'GET MOVING',250,690,14,'#ffdb55');
}
export function drawCoverHUD(ctx,r){
 const player=r.cars[7],{place,gap}=raceStandings(r).find(row=>row.car===player),lap=Math.min(3,player.lap+1);
 panel(ctx,20,18,270,104);text(ctx,'POS',38,44,15,'#8ea4bd');text(ctx,`${place}/8`,38,103,56,'#fff','left','900');text(ctx,`LAP ${lap}/3`,156,64,24,'#fff','left','800');text(ctx,'FINAL LAP',156,94,14,'#ff982d');
 panel(ctx,950,18,310,104);text(ctx,'GAP TO LEADER',970,44,15,'#8ea4bd');text(ctx,gap===null?'LEADER':`+${gap.toFixed(2)}s`,970,88,42,'#ffd23f','left','900');text(ctx,'CHASE THE FLAG',970,110,13,'#9db1c8');
 panel(ctx,900,486,360,118);text(ctx,'SPEED',920,511,15,'#8ea4bd');text(ctx,`${speedKmh(player.speed)} KM/H`,920,565,54,player.boosting?'#ffb632':'#fff','left','900');text(ctx,'NITRO',920,590,12,'#8ea4bd');ctx.fillStyle='#263247';ctx.fillRect(974,580,266,10);ctx.fillStyle='#ff982d';ctx.fillRect(974,580,266*player.nitro/100,10);
 ctx.fillStyle='rgba(6,9,17,0.92)';ctx.fillRect(0,628,1280,92);ctx.strokeStyle='#ffd23f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,628);ctx.lineTo(1280,628);ctx.stroke();
 text(ctx,'ONE RULE: DRIFT THE FIGURE-8 CROSSOVER — NITRO PAYS ON THE STRAIGHT',640,666,23,'#ffd23f','center','900');text(ctx,'3 TRACKS · 4 CARS · 8-CAR FIELD · 3-RACE CUP · GARAGE UPGRADES',640,696,16,'#cfe3ee','center');
}
function drawMap(ctx,r,x,y,w,h){panel(ctx,x,y,w,h,.75);const pts=r.track.points;const minX=100,maxX=1150,minY=80,maxY=650;ctx.save();ctx.translate(x+10,y+10);ctx.scale((w-20)/(maxX-minX),(h-20)/(maxY-minY));ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x-minX,p.y-minY):ctx.moveTo(p.x-minX,p.y-minY));ctx.closePath();ctx.strokeStyle='#687184';ctx.lineWidth=18;ctx.stroke();r.cars.forEach(c=>{ctx.fillStyle=c.player?'#ffe45b':c.spec.color;ctx.beginPath();ctx.arc(c.x-minX,c.y-minY,14,0,7);ctx.fill()});ctx.restore();}
function format(s){return `${Math.floor(s/60)}:${(s%60).toFixed(2).padStart(5,'0')}`}
export {format};
