import {CARS,DRIVER_NAMES,POINTS,TRACKS} from './config.js';
import {makeTrack} from './track.js';
import {createCar,placeCars,drive,collide} from './physics.js';
import {updateAI} from './ai.js';
// The grid, HUD and staged frames all use the same ordering and gap source.
export function raceStandings(r){const grid=r.countdown>0;const order=[...r.cars].sort(grid?(a,b)=>a.index-b.index:(a,b)=>(b.lap+b.progress)-(a.lap+a.progress));const leader=order[0];return order.map((car,i)=>({car,place:i+1,gap:grid||i===0?null:Math.max(0,((leader.lap+leader.progress)-(car.lap+car.progress))*r.track.length/Math.max(1,leader.speed))}));}
export function makeRace(trackIndex=0,carIndex=0,upgrades={engine:0,grip:0,nitro:0}){const track=makeTrack(TRACKS[trackIndex]);const cars=[];for(let i=0;i<8;i++){const spec={...CARS[i===7?carIndex:(carIndex+i)%CARS.length]};if(i===7){spec.speed+=upgrades.engine*.35;spec.grip+=upgrades.grip*.35;spec.boost+=upgrades.nitro*.4;}cars.push(createCar(spec,DRIVER_NAMES[i],i,i===7));}placeCars(cars,track);return {track,cars,trackIndex,carIndex,upgrades,time:0,countdown:3.2,started:false,over:false,results:null,previousRanks:Object.fromEntries(cars.map(c=>[c.index,c.index+1]))};}
export function tick(r,input,dt){r.time+=dt;if(r.countdown>0){r.countdown-=dt;if(r.countdown<=0)r.started=true;return;}if(r.over)return;const player=r.cars[7],before={speed:player.speed,boosting:player.boosting,drifting:player.drifting,driftDuration:r.driftDuration,braking:r.braking};drive(player,input,r.track,dt);updateAI(r.cars,r.track,dt);collide(r.cars);updateTelemetry(r,input,before,dt);r.cars.forEach(c=>{if(c.lap>=3)c.finished=true});const order=raceStandings(r).map(row=>row.car);r.position=order.indexOf(player)+1;if(player.finished||r.time>180){r.over=true;r.results=order.map((c,i)=>({...c,place:i+1,points:POINTS[i],finish:(r.time+(i*1.7)).toFixed(2)}));}}
export function resetRace(r){const fresh=makeRace(r.trackIndex,r.carIndex,r.upgrades);Object.keys(r).forEach(key=>delete r[key]);Object.assign(r,fresh);}

// Presentation telemetry observes the existing simulation; it never changes driving.
export function announce(r,label,points=0,priority=1){
 r.stylePoints=(r.stylePoints||0)+points;
 if(!r.event||r.event.until<=r.time||priority>=r.event.priority)r.event={label,points,priority,until:r.time+2.2};
}
export function updateTelemetry(r,input,before,dt){
 const p=r.cars[7];
 const order=raceStandings(r);r.rankChanges||={};
 order.forEach(({car,place})=>{const old=r.previousRanks?.[car.index];if(old!==undefined&&old!==place)r.rankChanges[car.index]={delta:old-place,until:r.time+3};});
 r.previousRanks=Object.fromEntries(order.map(({car,place})=>[car.index,place]));
 if(p.boosting&&!before.boosting)announce(r,'NITRO BURN',40,1);
 r.driftDuration=p.drifting?(r.driftDuration||0)+dt:0;
 if(before.drifting&&!p.drifting&&(before.driftDuration||0)>.35){
  r.driftChain=r.time-(r.lastDrift||-99)<4?(r.driftChain||0)+1:1;r.lastDrift=r.time;
  announce(r,`DRIFT CHAIN x${r.driftChain}`,50*r.driftChain,2);
 }
 const corner=r.track.corners.find(c=>Math.hypot(p.x-r.track.points[c.point].x,p.y-r.track.points[c.point].y)<80);
 if(corner&&input.down&&!before.braking&&before.speed>p.spec.speed*39*.65&&r.time-(r.lastBrake||-99)>3){r.lastBrake=r.time;announce(r,'LATE BRAKE',80,2);}
 const crossover=r.track.points[r.track.corners.find(c=>c.name==='CROSSOVER')?.point||0];
 const inCross=r.track.id==='cinder'&&Math.hypot(p.x-crossover.x,p.y-crossover.y)<75;
 if(inCross&&!r.inCross&&p.speed>p.spec.speed*39*.8&&!input.down)announce(r,'CROSSOVER FLAT',150,3);
 r.inCross=inCross;r.braking=input.down;
}
