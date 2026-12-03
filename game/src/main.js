import {makeRace,tick} from './race.js';import {input} from './input.js';import {renderRace,renderMenu} from './render.js';import {shotName,shotState,stageRace} from './shots.js';import {DRIVER_NAMES,CARS,TRACKS} from './config.js';import {makeTrack} from './track.js';
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');let state='menu',race=makeRace(),last=performance.now(),shot=shotState(shotName()),meta={coins:420,track:0,upgrades:{engine:1,grip:1,nitro:0},standings:DRIVER_NAMES.map((name)=>({name,points:0}))};
if(shot){state=shot.screen;race=makeRace(shot.track,shot.car);stageRace(race,shot);if(race.results)meta.standings=meta.standings.map(d=>({...d,points:race.results.find(row=>row.driver===d.name)?.points||0}));}
function frame(now){const dt=Math.min(.04,(now-last)/1000);last=now;if(state==='race'&& !shot)tick(race,input(),dt);if(state==='race')renderRace(ctx,race);else renderMenu(ctx,state,{car:race.carIndex},race.track,{...meta,results:race.results,dossier:race.dossier});requestAnimationFrame(frame)}requestAnimationFrame(frame);
window.addEventListener('keydown',e=>{
 if(shot)return;
 if(state==='select'){
  if(['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(e.code)){const direction=['ArrowLeft','KeyA'].includes(e.code)?-1:1;race.carIndex=(race.carIndex+direction+CARS.length)%CARS.length;}
  if(['ArrowUp','KeyW','ArrowDown','KeyS'].includes(e.code)){const direction=['ArrowUp','KeyW'].includes(e.code)?-1:1;meta.track=(meta.track+direction+TRACKS.length)%TRACKS.length;race.track=makeTrack(TRACKS[meta.track]);}
 }
 if(e.code==='Enter'){
  if(state==='menu'){meta.round=0;meta.standings=DRIVER_NAMES.map(name=>({name,points:0}));state='select';}
  else if(state==='select'){state='race';race=makeRace(meta.track,race.carIndex,meta.upgrades);}
  else if(state==='race'&&race.over){meta.standings=meta.standings.map(d=>({...d,points:d.points+(race.results.find(row=>row.driver===d.name)?.points||0)}));state='end';}
  else if(state==='end')state='standings';
  else if(state==='standings')state='garage';
  else if(state==='garage'){meta.round=(meta.round||0)+1;if(meta.round<3){meta.track=(meta.track+1)%TRACKS.length;race.track=makeTrack(TRACKS[meta.track]);state='select';}else state='champion';}
  else if(state==='champion'){meta.track=0;race=makeRace(0,race.carIndex,meta.upgrades);state='menu';}
 }
 if(e.code==='Escape')state=state==='race'?'menu':'race';
});
