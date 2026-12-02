import {nearest,pointAt} from './track.js';
export function createCar(spec,driver,index,player=false){return {spec,driver,index,player,x:0,y:0,angle:0,speed:0,progress:0,lap:0,nitro:player?72:50,drifting:false,marks:[],smoke:[],sparks:[],finished:false,damage:0};}
export function placeCars(cars,track){cars.forEach((c,i)=>{const p=pointAt(track,0.02-i*.012),q=pointAt(track,0.02-i*.012+.002);c.x=p.x+(i%2?16:-16);c.y=p.y+i*3;c.angle=Math.atan2(q.y-p.y,q.x-p.x);c.progress=(0.02-i*.012+1)%1;});}
export function drive(car,ctl,track,dt,sim=false){
 const grip=car.spec.grip/7, max=car.spec.speed*39, accel=car.spec.speed*15;
 if(ctl.up)car.speed+=accel*dt;else car.speed-=car.speed*0.65*dt;if(ctl.down)car.speed-=accel*1.35*dt;
 const steer=(ctl.right?1:0)-(ctl.left?1:0);car.angle+=steer*(1.5+Math.min(car.speed/max,1)*2.4)*grip*dt;
 car.drifting=!!ctl.drift&&car.speed>max*.35;if(car.drifting){car.speed*=.992;car.nitro=Math.min(100,car.nitro+18*dt);if(Math.random()<.8)car.marks.push({x:car.x,y:car.y,a:car.angle,life:1});}
 if(ctl.boost&&car.nitro>0){car.speed+=accel*1.1*dt;car.nitro-=28*dt;car.boosting=true}else car.boosting=false;
 car.speed=Math.max(0,Math.min(max*(car.boosting?1.25:1),car.speed));car.x+=Math.cos(car.angle)*car.speed*dt;car.y+=Math.sin(car.angle)*car.speed*dt;
 const n=nearest(track,car.x,car.y), off=n.dist>58;if(off){car.speed*=Math.pow(.28,dt);car.damage=Math.min(100,car.damage+4*dt);}else car.damage=Math.max(0,car.damage-dt*2);
 const p=n.index/track.samples.length;const prev=car.progress;car.progress=p;if(prev>.8&&p<.2)car.lap++;if(prev<.2&&p>.8)car.lap=Math.max(0,car.lap-1);
 car.x+=(n.point.x-car.x)*Math.min(1,dt*(off?2.2:.35));car.y+=(n.point.y-car.y)*Math.min(1,dt*(off?2.2:.35));
 car.smoke=car.drifting?[...car.smoke,{x:car.x-Math.cos(car.angle)*15,y:car.y-Math.sin(car.angle)*15,life:1}].slice(-24):car.smoke.map(s=>({...s,life:s.life-dt})).filter(s=>s.life>0);car.marks=car.marks.map(m=>({...m,life:m.life-dt*.1})).filter(m=>m.life>0).slice(-70);car.sparks=car.sparks.map(s=>({...s,life:s.life-dt})).filter(s=>s.life>0);
 return off;
}
export function collide(cars){for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<28&&d>0){a.speed*=.82;b.speed*=.82;a.sparks.push({x:a.x,y:a.y,life:.35});b.sparks.push({x:b.x,y:b.y,life:.35});const k=(28-d)/d*.5;a.x-=dx*k;a.y-=dy*k;b.x+=dx*k;b.y+=dy*k;}}}
