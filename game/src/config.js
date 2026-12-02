export const W=1280,H=720;
export const CARS=[
 {id:'kestrel',name:'KESTREL',color:'#f6c945',accent:'#241d2d',speed:7.5,grip:7.2,boost:6.8,shape:'wedge',desc:'BALANCED SCOUT'},
 {id:'mako',name:'MAKO',color:'#35d8e8',accent:'#07344b',speed:8.7,grip:5.2,boost:7.5,shape:'shark',desc:'FAST • LOOSE'},
 {id:'banteng',name:'BANTENG',color:'#ef654f',accent:'#421e2b',speed:6.4,grip:9.2,boost:5.2,shape:'muscle',desc:'HEAVY • GRIPPY'},
 {id:'komet',name:'KOMET',color:'#d28cff',accent:'#29124f',speed:8.1,grip:4.6,boost:9.4,shape:'arrow',desc:'BOOST • FRAGILE'}
];
const cp=(x,y)=>({x,y});
export const TRACKS=[
 {id:'cinder',name:'CINDER PEAK',subtitle:'HAIRPINS AROUND THE CRATER',theme:'cinder',road:'#4e535e',ground:'#252a2e',lava:'#f04d25',points:[cp(260,540),cp(150,430),cp(190,270),cp(360,170),cp(530,205),cp(600,310),cp(690,210),cp(850,150),cp(1050,230),cp(1100,390),cp(980,520),cp(780,545),cp(680,470),cp(570,530),cp(420,610)]},
 {id:'coral',name:'CORAL COAST',subtitle:'FULL-THROTTLE BEACH SWEEPERS',theme:'coral',road:'#c65e5e',ground:'#e8c483',lava:'#29c5be',points:[cp(170,470),cp(180,280),cp(350,160),cp(600,145),cp(880,170),cp(1100,275),cp(1080,430),cp(900,540),cp(650,570),cp(410,550),cp(250,620)]},
 {id:'neon',name:'NEON DOCKS',subtitle:'ANGULAR STREETS AFTER DARK',theme:'neon',road:'#353b54',ground:'#101525',lava:'#fa3df1',points:[cp(170,540),cp(170,250),cp(360,120),cp(540,210),cp(690,100),cp(1050,120),cp(1120,290),cp(970,360),cp(1100,550),cp(820,610),cp(620,470),cp(420,610)]}
];
export const POINTS=[10,8,6,5,4,3,2,1];
export const DRIVER_NAMES=['NOVA','RIFT','EMBER','QUILL','TIDE','AXEL','VOLT','YOU'];
