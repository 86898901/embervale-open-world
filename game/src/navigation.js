import {bridges,river,roadDistance,dist} from './world.js'
export function passable(x,y){
  return Math.abs(x)<=2400 && Math.abs(y)<=2400 &&
   (Math.abs(y-river(x))>140 || bridges.some(b=>Math.abs(b-x)<82))
}
const tiles=new Map()
for(let x=-2400;x<=2400;x+=50)for(let y=-2400;y<=2400;y+=50)
  if(passable(x,y))tiles.set(x*10000+y,{x,y,cost:roadDistance({x,y})<65?1:1.42})
function nearest(p){
  let best,d=Infinity
  for(const tile of tiles.values()){
    const n=(p.x-tile.x)**2+(p.y-tile.y)**2
    if(n<d){best=tile;d=n}
  }
  return best
}
export function route(start,goal){
  if(!goal)return []
  const a=nearest(start),b=nearest(goal)
  const frontier=new Set([a]),cost=new Map([[a,0]]),parent=new Map()
  while(frontier.size){
    let current,score=Infinity
    for(const p of frontier){
      const value=cost.get(p)+dist(p,b)
      if(value<score){score=value;current=p}
    }
    if(current===b) break
    frontier.delete(current)
    for(const dx of [-50,0,50])for(const dy of [-50,0,50]){
      const next=tiles.get((current.x+dx)*10000+current.y+dy)
      if(!next||!passable(current.x+dx/2,current.y+dy/2))continue
      const total=cost.get(current)+Math.hypot(dx,dy)*next.cost
      if(total<(cost.get(next)??Infinity)){
        cost.set(next,total)
        parent.set(next,current)
        frontier.add(next)
      }
    }
  }
  const path=passable(goal.x,goal.y)?[goal]:[]
  for(let p=b;p;p=parent.get(p))path.unshift(p)
  return path
}
