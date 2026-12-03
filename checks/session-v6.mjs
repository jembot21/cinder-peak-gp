import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const {CARS,TRACKS}=await import(`${root}/game/src/config.js`);
const {makeRace,tick,resetRace,raceStandings}=await import(`${root}/game/src/race.js`);
const {shotState,stageRace}=await import(`${root}/game/src/shots.js`);
const {renderRace,renderMenu}=await import(`${root}/game/src/render.js`);
const {upcomingCorner}=await import(`${root}/game/src/track.js`);
assert.equal(CARS.length,6);assert.equal(TRACKS.length,5);
assert.equal(new Set(TRACKS.map(t=>JSON.stringify(t.points))).size,5);
for(let t=0;t<5;t++)for(let c=0;c<6;c++){
 const r=makeRace(t,c);assert.equal(r.cars[7].spec.id,CARS[c].id);assert.equal(r.track.corners.length,8);
 assert.equal(new Set(r.track.corners.map(c=>c.name)).size,8);
 assert.equal(raceStandings(r).length,8);assert.equal(raceStandings(r)[7].car.driver,'YOU');
 for(const p of [0,.2,.5,.99])assert.ok(upcomingCorner(r.track,p).name);
 for(let i=0;i<200;i++)tick(r,{up:true,boost:i>180},.02);
 assert.ok(Number.isFinite(r.cars[7].x));assert.ok(r.cars[7].speed>0);
 resetRace(r);assert.equal(r.time,0);assert.equal(r.event,undefined);assert.equal(r.stylePoints,undefined);
}
console.log('PASS: 30 track/car combinations, 40 unique named corners, drive/reset');
const neutral={up:false,down:false,left:false,right:false,boost:false,drift:false};
function ready(t=0){const r=makeRace(t);r.countdown=0;r.started=true;return r;}
function pose(r,index=30){const p=r.cars[7],a=r.track.samples[index],b=r.track.samples[index+1];Object.assign(p,{x:a.x,y:a.y,angle:Math.atan2(b.y-a.y,b.x-a.x),progress:index/r.track.samples.length,speed:p.spec.speed*39*.9});return p;}
let r=ready(1);pose(r);tick(r,{...neutral,boost:true},.02);assert.equal(r.event.label,'NITRO BURN');assert.equal(r.stylePoints,40);
const until=r.event.until;for(let i=0;i<5;i++)tick(r,{...neutral,boost:true},.02);assert.equal(r.stylePoints,40);assert.equal(r.event.until,until);
r=ready();let i=r.track.samples.findIndex(p=>p.seg===5);pose(r,i);tick(r,{...neutral,up:true},.02);assert.equal(r.event.label,'CROSSOVER FLAT');assert.equal(r.stylePoints,150);
r=ready();i=r.track.samples.findIndex(p=>p.seg===r.track.corners[2].point);pose(r,i);tick(r,{...neutral,down:true},.02);assert.equal(r.event.label,'LATE BRAKE');assert.equal(r.stylePoints,80);
r=ready(1);for(let chain=1;chain<=3;chain++){pose(r,5);for(let j=0;j<23;j++)tick(r,{...neutral,up:true,drift:true},.02);tick(r,neutral,.02);assert.equal(r.event.label,`DRIFT CHAIN x${chain}`);}
assert.equal(r.stylePoints,300);for(let i=0;i<120;i++)tick(r,neutral,.02);assert.ok(r.time>r.event.until);
console.log('PASS: real tick events, held-boost debounce, drift chains and expiry');
const draws=[];const gradient={addColorStop(){}};
const ctx=new Proxy({fillText(s,x,y){draws.push({s:String(s),x,y,color:this.fillStyle});},createRadialGradient(){return gradient;}},{get(o,k){return k in o?o[k]:(()=>{});},set(o,k,v){o[k]=v;return true;}});
for(const name of ['start','cover','grid','end']){
 const shot=shotState(name),r=makeRace(shot.track,shot.car);stageRace(r,shot);
 const state=JSON.stringify(r);draws.length=0;renderRace(ctx,r);const first=JSON.stringify(draws);draws.length=0;renderRace(ctx,r);
 assert.equal(JSON.stringify(draws),first);assert.equal(JSON.stringify(r),state);
 if(name==='start'||name==='cover'){
  assert.equal(r.cars[7].boosting,true);assert.ok(r.cars[7].speed<=r.cars[7].spec.speed*39*1.25);assert.ok(r.time<180);
  for(const c of r.cars)assert.ok(draws.some(d=>d.s===c.driver));
  assert.equal(draws.filter(d=>/^\+\d+\.\d\ds$/.test(d.s)).length,8);
  assert.ok(draws.some(d=>d.s===r.event.label));assert.ok(draws.some(d=>d.s.startsWith('NEXT: ')));
  assert.equal(r.position,raceStandings(r).find(d=>d.car.player).place);
 }
}
for(const mode of ['menu','select','garage','standings','champion','end'])renderMenu(ctx,mode,{car:5},TRACKS[4],{standings:[],results:[]});
for(let t=0;t<5;t++)renderRace(ctx,makeRace(t));
console.log('PASS: all render paths, both frozen covers, eight tower gaps/names, callouts, next corner');
// Walk the real menu's key handlers, without changing its production code.
const handlers={},canvas={getContext:()=>ctx};globalThis.document={querySelector:()=>canvas};
globalThis.window={addEventListener(k,fn){(handlers[k]||=[]).push(fn);}};globalThis.location={search:''};
let frame;globalThis.requestAnimationFrame=fn=>{frame=fn;};
await import(`${root}/game/src/main.js`);
const key=code=>handlers.keydown.forEach(fn=>fn({code,preventDefault(){}}));let simTime=performance.now();const step=()=>frame(simTime+=40);
key('Enter');for(let i=0;i<5;i++)key('ArrowRight');for(let i=0;i<4;i++)key('ArrowDown');
draws.length=0;step();
assert.ok(draws.some(d=>d.s==='VULCAN'&&d.color==='#ffdc59'));assert.ok(draws.some(d=>d.s==='RIFT CANYON'&&d.color==='#ffdc59'));
for(let round=0;round<3;round++){
 key('Enter');step();
 // Existing timeout path ends each race; production clamps frames to 40 ms.
 for(let j=0;j<4600;j++){draws.length=0;step();}
 for(let j=0;j<4;j++)key('Enter');
}
draws.length=0;step();assert.ok(draws.some(d=>d.s==='CHAMPION'));
console.log('PASS: keyboard selects sixth car/fifth track; cup ends after exactly three races');
assert.equal(JSON.parse(readFileSync(`${root}/shots.json`))[0].query,'?shot=start&seed=1');
