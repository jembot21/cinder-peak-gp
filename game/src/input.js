const keys=new Set();
window.addEventListener('keydown',e=>{keys.add(e.code);if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();});
window.addEventListener('keyup',e=>keys.delete(e.code));
export function input(){return {up:keys.has('ArrowUp')||keys.has('KeyW'),down:keys.has('ArrowDown')||keys.has('KeyS'),left:keys.has('ArrowLeft')||keys.has('KeyA'),right:keys.has('ArrowRight')||keys.has('KeyD'),boost:keys.has('Space')||keys.has('ShiftLeft')||keys.has('ShiftRight'),drift:keys.has('ControlLeft')||keys.has('ControlRight')||keys.has('KeyS'),pause:keys.has('Escape')}}
export const pressed=(code)=>keys.has(code);
