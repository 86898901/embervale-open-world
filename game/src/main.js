import {canvas,c} from './paint.js'
import {sites,dist,clamp} from './world.js'
import {route} from './navigation.js'
import {journey,interact} from './quest.js'
import {traveler,rideTo,move} from './player.js'
import {camera,render} from './render.js'
import {hud,mapPoint} from './hud.js'
const shot=new URLSearchParams(location.search).get('shot')
const p=traveler(shot),q=journey(shot),keys=new Set()
let cam,scale,t=0,last=performance.now(),path=[],refresh=0
function resize(){
  scale=Math.min(innerWidth/1100,innerHeight/800)
  canvas.width=innerWidth;canvas.height=innerHeight
  c.scale(scale,scale)
}
resize()
addEventListener('resize',resize)
addEventListener('blur',()=>keys.clear())
addEventListener('keydown',e=>{
  const key=e.key.toLowerCase()
  keys.add(key)
  if(e.repeat)return
  if(key==='m')p.horse=!p.horse
  if(key==='q')p.face*=-1
  if(key==='e'){interact(p,q);refresh=0}
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
canvas.addEventListener('wheel',e=>p.zoom=clamp(p.zoom-e.deltaY*.001,.68,1.27))
canvas.addEventListener('pointerdown',e=>{
  const x=e.clientX/scale,y=e.clientY/scale
  const map=mapPoint(x,y,cam.w,cam.h)
  if(!map&&y<=cam.horizon)return
  const goal=map||cam.pick(x,y)
  const site=sites.find(s=>dist(s,goal)<(map?250:115))
  if(site&&q.stage===1&&sites.indexOf(site)>0&&site!==sites[6]&&!q.found.has(sites.indexOf(site)))q.target=site
  rideTo(p,site||goal)
  refresh=0
})
function frame(now){
  const dt=Math.min(.055,(now-last)/1000)
  last=now;t+=dt;q.timer=Math.max(0,q.timer-dt)
  for(let i=0;i<4;i++)move(p,keys,q,dt/4)
  cam=camera(p,innerWidth/scale,innerHeight/scale)
  if(t>refresh){path=route(p,q.target);refresh=t+.28}
  const hour=(({play:16.7,start:19.4,village:12,end:7}[shot]??16.8)+t/10)%24
  render(p,q,cam,path,t,hour)
  hud(p,q,cam,path,hour)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
