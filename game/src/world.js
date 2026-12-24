export const sites = [
  {name:'Hearth Village',x:-1010,y:980,type:'elder'},
  {name:'Sunmill',x:420,y:-680,type:'mill'},
  {name:'Tidewatch',x:1910,y:-1570,type:'beacon'},
  {name:'Old Arches',x:-1630,y:-1490,type:'ruins'},
  {name:'Foxwood',x:-1860,y:250,type:'forest'},
  {name:'Honey Farm',x:1630,y:1370,type:'farm'},
  {name:'Star Shrine',x:100,y:-2020,type:'shrine'}
]
export const bridges = [-1340,0,1390]
export const river = x => 110*Math.sin(x*.003)+x*.075
export const dist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y)
export const clamp = (x,min,max)=>Math.max(min,Math.min(max,x))
export const point = (x,y)=>({x,y})
export const roads = []
const [v,m,l,r,f,h,s]=sites
for(const x of bridges) roads.push([point(x,river(x)+260),point(x,river(x)-260)])
roads.push([v,point(-590,920),point(-90,470),roads[1][0]],
 [roads[1][1],point(180,-480),m,point(1250,-940),l],
 [m,s,r,roads[0][1]], [s,l,roads[2][1]], [f,roads[0][0],v],
 [roads[2][0],h,point(680,890),point(-90,470)], [r,m])
export function roadDistance(p) {
  let best=Infinity
  for(const path of roads) for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],x=b.x-a.x,y=b.y-a.y
    const t=clamp(((p.x-a.x)*x+(p.y-a.y)*y)/(x*x+y*y),0,1)
    best=Math.min(best,Math.hypot(p.x-a.x-t*x,p.y-a.y-t*y))
  }
  return best
}
let seed=861
export function random(){ seed=seed*16807%2147483647; return seed/2147483647 }
export const scenery=[]
function put(type,x,y,size=1){scenery.push({type,x,y,size,seed:random()})}
for(const site of sites) put(site.type,site.x,site.y)
for(const x of bridges) for(const i of [-1,1]) for(let j=-2;j<=2;j++)
  put('post',x+94*i,river(x)+j*95, j%2===0?1:.6)
for(const [x,y,z] of [[-1320,920,1],[-760,760,1.2],[-1070,570,.95],[-1520,610,.8],[-440,-420,1.2],[-840,-650,1],[-245,-880,.8],[1370,1100,1],[1860,1260,1.1]])
  put('house',x,y,z)
for(let i=0;i<9;i++) put('fence',1120+i*96,1530)
for(let i=0;i<160;i++) put('wheat',1120+random()*750,1190+random()*320)
for(let i=0;i<1400;i++){
  const p=point(random()*6300-3150,random()*6500-3800)
  if(Math.abs(p.y-river(p.x))<180 || roadDistance(p)<164 || sites.some(t=>dist(t,p)<290)) continue
  if(Math.abs(p.x)<850 && p.y>-900 && p.y<500 && Math.abs(p.x)<390) continue
  const grove=dist(p,f)<690
  if(!grove && random()<.48) continue
  put(random()<.47?'pine':'oak',p.x,p.y,(.48+random()*.74)*(grove?1.25:1))
}
for(let i=0;i<19000;i++){
  const x=random()*5400-2700,y=random()*5400-2700
  if(Math.abs(y-river(x))<150) continue
  const d=roadDistance({x,y})
  put(d<83?'stone':random()<.16?'flowers':'grass',x,y,.55+random()*.85)
}
for(const [x,y] of [[-660,440],[560,410],[-1400,1200],[-550,1240],[830,-420],[-1870,-1220],[1340,770],[520,-1680]])
  put('oak',x,y,1.2)
export const caches=[point(-2200,1540),point(890,-1710),point(-650,-920),point(2060,550)]
for(const p of caches)put('cache',p.x,p.y)
