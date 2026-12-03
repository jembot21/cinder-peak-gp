import {nearest} from './track.js';
import {raceStandings,announce} from './race.js';
import {POINTS} from './config.js';
export function shotName(){return new URLSearchParams(location.search).get('shot')||''}
export function shotState(name){if(name==='cover')return {screen:'race',track:0,car:0,cover:true};if(name==='start')return {screen:'race',track:0,car:0,stage:26};if(name==='select')return {screen:'select',track:0,car:0};if(name==='grid')return {screen:'race',track:0,car:0,stage:0};if(name==='end')return {screen:'end',track:2,car:1,stage:190};return null;}
// Interpolate within the current track segment; a short look-ahead can hit
// the same discrete sample twice and incorrectly point a staged car east.
function coverPose(track,progress,lane){
 const sample=((progress%1+1)%1)*track.samples.length,index=Math.floor(sample),t=sample-index;
 const p=track.samples[index],q=track.samples[(index+1)%track.samples.length],angle=Math.atan2(q.y-p.y,q.x-p.x);
 return {x:p.x+(q.x-p.x)*t-Math.sin(angle)*lane,y:p.y+(q.y-p.y)*t+Math.cos(angle)*lane,angle};
}
export function stageRace(r,shot){
 if(shot.cover){
  r.countdown=0;r.started=true;r.over=false;r.time=87.42;r.cinematic=true;
  r.cars.forEach(c=>{c.lap=2;c.finished=false;c.boosting=false;c.drifting=false;c.marks=[];c.smoke=[];});
  const track=r.track;
  [[0,.998,16,240],[7,.958,-2,427],[2,.928,22,r.cars[2].spec.speed*39],[1,.905,-20,r.cars[1].spec.speed*39],[3,.878,12,r.cars[3].spec.speed*39],[4,.86,0,r.cars[4].spec.speed*39],[5,.84,0,r.cars[5].spec.speed*39],[6,.82,0,r.cars[6].spec.speed*39]].forEach(([index,progress,lane,speed])=>{const car=r.cars[index];car.progress=progress;car.speed=speed;Object.assign(car,coverPose(track,progress,lane));});
  const player=r.cars[7];player.speed=player.spec.speed*39*1.25;player.boosting=true;player.nitro=71;player.streak=true;player.drifting=true;player.angle+=.28;
  r.driftChain=3;announce(r,'DRIFT CHAIN x3',150,2);r.rankChanges={7:{delta:1,until:r.time+3},2:{delta:-1,until:r.time+3}};
  const cos=Math.cos(player.angle),sin=Math.sin(player.angle);
  player.smoke=Array.from({length:6},(_,i)=>{const distance=15+i*3,side=i%2?7:-7;return {x:player.x-cos*distance-sin*side,y:player.y-sin*distance+cos*side,life:.85-i*.09};});
  player.marks=Array.from({length:16},(_,i)=>{const distance=16+Math.floor(i/2)*2,side=i%2?8:-8;return {x:player.x-cos*distance-sin*side,y:player.y-sin*distance+cos*side,a:player.angle,life:.9-Math.floor(i/2)*.08};});
  r.cars[2].streak=true;
  r.camera={x:(player.x+260)/2,y:(player.y+540)/2,zoom:2.6};
  r.position=raceStandings(r).find(row=>row.car===player).place;return;
 }
 if(shot.stage===0){r.countdown=2.7;r.position=raceStandings(r).find(row=>row.car.player).place;return;}
 if(shot.screen==='race'){
  r.countdown=0;r.started=true;r.over=false;r.time=26;
  const hairpin=nearest(r.track,600,310).index/r.track.samples.length;
  // Tower order, from the exit straight back through the hairpin. Staggered
  // lanes leave daylight around every car and room for the player's exhaust,
  // while the .070 progress span retains the original +0.00s to +0.59s gaps.
  const order=[r.cars[0],r.cars[1],r.cars[7],...r.cars.slice(2,7)];
  const offsets=[.068,.065,.0605,.0383,.0353,.0118,.008,-.002];
  const lanes=[31,0,-31,-8,31,20,-14,31];
  order.forEach((c,i)=>{c.lap=1;c.progress=hairpin+offsets[i];Object.assign(c,coverPose(r.track,c.progress,lanes[i]));c.speed=c.spec.speed*39;c.boosting=false;c.drifting=false;c.marks=[];c.smoke=[];c.finished=false;});
  const player=r.cars[7];player.speed=player.spec.speed*39*1.25;player.boosting=true;player.nitro=64;
  announce(r,'NITRO BURN',40,1);r.rankChanges={7:{delta:1,until:r.time+3},2:{delta:-1,until:r.time+3}};
  const ember=r.cars[2],cos=Math.cos(ember.angle),sin=Math.sin(ember.angle);ember.drifting=true;
  ember.smoke=Array.from({length:6},(_,i)=>{const distance=22+i*3,side=i%2?7:-7;return {x:ember.x-cos*distance-sin*side,y:ember.y-sin*distance+cos*side,life:.8-i*.07};});
  ember.marks=Array.from({length:12},(_,i)=>{const distance=18+Math.floor(i/2)*3,side=i%2?8:-8;return {x:ember.x-cos*distance-sin*side,y:ember.y-sin*distance+cos*side,a:ember.angle,life:.85-Math.floor(i/2)*.06};});
  r.position=raceStandings(r).find(row=>row.car.player).place;
 }
 if(shot.screen==='end'){r.results=['YOU','NOVA','RIFT','EMBER','QUILL','TIDE','AXEL','VOLT'].map((driver,i)=>({driver,place:i+1,finish:`${71+i}.42`,points:POINTS[i]}));r.dossier={bestLap:'23.18',topSpeed:312,overtakes:5,nitro:3};r.over=true;}
}
