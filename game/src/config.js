export const W=1280,H=720;
export const CARS=[
 {id:'kestrel',name:'KESTREL',color:'#f6c945',accent:'#241d2d',speed:7.5,grip:7.2,boost:6.8,shape:'wedge',desc:'BALANCED SCOUT'},
 {id:'mako',name:'MAKO',color:'#35d8e8',accent:'#07344b',speed:8.7,grip:5.2,boost:7.5,shape:'shark',desc:'FAST • LOOSE'},
 {id:'banteng',name:'BANTENG',color:'#ef654f',accent:'#421e2b',speed:6.4,grip:9.2,boost:5.2,shape:'muscle',desc:'HEAVY • GRIPPY'},
 {id:'komet',name:'KOMET',color:'#d28cff',accent:'#29124f',speed:8.1,grip:4.6,boost:9.4,shape:'arrow',desc:'BOOST • FRAGILE'},
 {id:'osprey',name:'OSPREY',color:'#b5ef80',accent:'#183c32',speed:7.1,grip:8.5,boost:7.8,shape:'tourer',desc:'PRECISE • ENDURANCE'},
 {id:'vulcan',name:'VULCAN',color:'#f3ede1',accent:'#d33345',speed:9.3,grip:5.8,boost:6.2,shape:'prototype',desc:'TOP SPEED • COMMITTED'}
];
const cp=(x,y)=>({x,y});
export const TRACKS=[
 {id:'cinder',name:'CINDER PEAK',subtitle:'HAIRPINS AROUND THE CRATER',theme:'cinder',road:'#4e535e',ground:'#252a2e',lava:'#f04d25',points:[cp(260,540),cp(150,430),cp(190,270),cp(360,170),cp(530,205),cp(600,310),cp(690,210),cp(850,150),cp(1050,230),cp(1100,390),cp(980,520),cp(780,545),cp(680,470),cp(570,530),cp(420,610)]},
 {id:'coral',name:'CORAL COAST',subtitle:'FULL-THROTTLE BEACH SWEEPERS',theme:'coral',road:'#c65e5e',ground:'#e8c483',lava:'#29c5be',points:[cp(170,470),cp(180,280),cp(350,160),cp(600,145),cp(880,170),cp(1100,275),cp(1080,430),cp(900,540),cp(650,570),cp(410,550),cp(250,620)]},
 {id:'neon',name:'NEON DOCKS',subtitle:'ANGULAR STREETS AFTER DARK',theme:'neon',road:'#353b54',ground:'#101525',lava:'#fa3df1',points:[cp(170,540),cp(170,250),cp(360,120),cp(540,210),cp(690,100),cp(1050,120),cp(1120,290),cp(970,360),cp(1100,550),cp(820,610),cp(620,470),cp(420,610)]},
 {id:'harbour',name:'ASHEN HARBOUR',subtitle:'THE BREAKWATER LOOP',theme:'harbour',road:'#4b6069',ground:'#1d333e',lava:'#64d9d6',points:[cp(170,540),cp(150,180),cp(420,130),cp(420,330),cp(650,330),cp(650,140),cp(1050,140),cp(1120,340),cp(990,560),cp(730,590),cp(540,490),cp(340,590)]},
 {id:'canyon',name:'RIFT CANYON',subtitle:'RIDGELINE SPRINT CIRCUIT',theme:'canyon',road:'#665663',ground:'#382b36',lava:'#ffa15d',points:[cp(160,560),cp(240,300),cp(390,140),cp(500,290),cp(670,140),cp(830,300),cp(1080,160),cp(1120,490),cp(920,580),cp(790,430),cp(630,580),cp(470,420),cp(330,590)]}
];
// Corner names follow the actual route, at authored control-point indices.
const CORNERS=[
 ['CINDER GATE','THE FURNACE','ASH RISE','CRATER RIM','CROSSOVER','THE CRUCIBLE','MAGMA BEND','LAST EMBER'],
 ['SHELL TURN','REEF HOOK','PALM SWEEP','SUNSET ARC','SURF BREAK','TIDELINE','PEARL BEND','COAST GATE'],
 ['DOCK ONE','SWITCHBACK','NEON NEEDLE','GANTRY','FREIGHT TURN','CONTAINER CUT','NIGHT SHIFT','LAST LIGHT'],
 ['ANCHOR POINT','CUSTOMS','DRY DOCK','THE SLIPWAY','LIGHTHOUSE','BREAKWATER','TUG TURN','HOME PORT'],
 ['DUST GATE','EAGLE RISE','THE NOTCH','RED SADDLE','RIFT EDGE','SCORPION','FALL LINE','LAST RIDGE']
];
TRACKS.forEach((track,i)=>{track.corners=CORNERS[i].map((name,j)=>({name,point:i===0?[0,1,3,4,5,7,9,13][j]:Math.floor(j*track.points.length/8)}));});
export const POINTS=[10,8,6,5,4,3,2,1];
export const DRIVER_NAMES=['NOVA','RIFT','EMBER','QUILL','TIDE','AXEL','VOLT','YOU'];
