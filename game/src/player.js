import {point,dist,roadDistance,sites} from './world.js'
import {passable,route} from './navigation.js'
import {announce} from './quest.js'
export function traveler(shot){
  const spawn={play:[-239,615],start:[-910,1060],village:[-910,1500],end:[100,-1700]}[shot]||[-910,1360]
  return {...point(...spawn),vx:0,vy:0,horse:shot==='play',stride:0,face:1,path:[],zoom:1}
}
export function rideTo(p,dest){p.path=route(p,dest)}
export function move(p,keys,q,dt){
  let x=(+keys.has('d')-keys.has('a'))*p.face,y=(+keys.has('s')-keys.has('w'))*p.face
  if(x||y)p.path=[]
  while(p.path.length&&dist(p,p.path[0])<14)p.path.shift()
  if(p.path.length){x=p.path[0].x-p.x;y=p.path[0].y-p.y}
  const speed=(p.horse?345:178)*(keys.has('shift')?1.52:1)*(1+q.secrets.size*.09)*(roadDistance(p)<95?1:.77)
  const k=speed/(Math.hypot(x,y)||1)
  const a=1-Math.exp(-dt*(p.path.length?25:10))
  p.vx+=(x*k-p.vx)*a
  p.vy+=(y*k-p.vy)*a
  if(passable(p.x+p.vx*dt,p.y))p.x+=p.vx*dt
  if(passable(p.x,p.y+p.vy*dt))p.y+=p.vy*dt
  p.stride+=Math.hypot(p.vx,p.vy)*dt*.047
  for(const s of sites)if(dist(s,p)<235&&!q.visited.has(s)){
    q.visited.add(s)
    if(!q.timer)announce(q,'Discovered  •  '+s.name)
  }
}
