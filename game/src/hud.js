import {sites,roads,river,bridges,dist,clamp} from './world.js'
import {nearby} from './quest.js'
import {box,c,line,oval,poly,diamond,glow} from './paint.js'
const gold='#ffcf70',white='#fff3ce',ink='#19192eeb'
function panel(x,y,w,h,r=13){
  box('#31162455',x,y+5,w,h,r)
  box('#e9ab61',x,y,w,h,r)
  box(ink,x+2,y+2,w-4,h-4,r-2)
}
function text(str,x,y,size=16,col=white,align='left',font='sans-serif'){
  c.font='bold '+size+'px '+font
  c.textAlign=align;c.fillStyle=col
  c.fillText(str,x,y)
}
export function mapPoint(x,y,w,h){
  if(x<w-302||y<h-302||x>w-22||y>h-22)return
  return {x:(x-w+162)*20,y:(y-h+162)*20}
}
function minimap(p,q,w,h,path){
  const x=w-162,y=h-162
  panel(x-140,y-140,280,280,19)
  c.save();c.translate(x,y)
  box('#364e44',-133,-133,266,266,14)
  for(let i=0;i<130;i++){
    const a=i*31%242-121,b=i*137%242-121
    poly('#223e3c',a-4,b,a,b-9,a+4,b)
  }
  for(let i=-132;i<132;i++)box('#4bbace',i,river(i*20)/20-7,2,15)
  for(const road of roads)line('#d19255',3,...road.flatMap(s=>[s.x/20,s.y/20]))
  for(const b of bridges)box('#ffd686',b/20-3,river(b)/20-10,7,20)
  c.setLineDash([5,3]);line('#fff782',4,p.x/20,p.y/20,...path.flatMap(s=>[s.x/20,s.y/20]));c.setLineDash([])
  for(const [i,s] of sites.entries()){
    const a=s.x/20,b=s.y/20
    if(s===q.target)oval('#fe9425',a,b,10)
    diamond(a,b,5,q.found.has(i)?'#5ee4d4':white)
    const label=s.name.split(' ').at(-1)
    const tx=i===0?-36:clamp(a,-91,91),ty=b+(i===6?-11:20)
    text(label,tx,ty+1,14,'#172634','center')
    text(label,tx,ty,14,white,'center')
  }
  const a=p.x/20,b=p.y/20
  oval('#282034',a,b,11)
  poly('#ff5138',a,b-10*p.face,a-8,b+8*p.face,a,b+4*p.face,a+8,b+8*p.face)
  oval(white,a,b,3)
  text('N',112,-106,15,gold,'center')
  text('CLICK TO TRAVEL',0,122,12,gold,'center')
  c.restore()
}
export function hud(p,q,cam,path,hour){
  const {w,h}=cam
  const title=['The first lantern','Gather the shards','Relight the shrine','Return to Ora','Valley restored'][q.stage]
  panel(22,22,322,126)
  text('E M B E R V A L E',43,50,15,gold)
  text(title,43,83,27,white,'left','serif')
  for(let i=0;i<5;i++){
    diamond(51+i*25,115,9,i<q.found.size?'#70f7ee':'#a58467')
    if(i>=q.found.size)diamond(51+i*25,115,6,'#32273c')
  }
  text(q.found.size+' / 5',178,121,18)
  text(q.stage===4?'WON':p.horse?'RIDING':'ON FOOT',321,120,13,gold,'right')
  panel(w-201,22,179,46)
  oval(gold,w-176,45,9)
  text((hour<6||hour>19?'Night':hour<9?'Dawn':hour>16?'Dusk':'Day')+'   '+String(Math.floor(hour)).padStart(2,'0')+':'+String(Math.floor(hour%1*60)).padStart(2,'0'),w-154,51,17)
  if(q.target){
    const {x,y,z}=cam.project(q.target)
    const behind=z<=0||y>h-80
    const cx=behind?w/2:clamp(x,133,w-133)
    const cy=behind?h-160:clamp(y-z*(q.target.type==='elder'?185:654),124,h-170)
    const label=(q.target===sites[0]?'Elder Ora':q.target.name)+'   '+Math.ceil(dist(p,q.target)/5)+' m'
    panel(cx-111,cy-32,222,42)
    text(label,cx,cy-4,19,gold,'center')
    diamond(cx,cy+22,9,gold)
    if(behind)text('Q  Turn around',cx,cy+53,17,white,'center')
  }
  minimap(p,q,w,h,path)
  const hint=nearby(p,q)
  if(hint||q.timer>0){
    const msg=q.timer>0?q.message:'[ E ]   '+(hint===sites[0]?'Talk to Ora':hint===sites[6]?'Light shrine':hint.name?'Inspect '+hint.name:'Open chest')
    c.font='bold 17px sans-serif'
    const width=c.measureText(msg).width+44
    panel(w/2-width/2,h-134,width,44)
    text(msg,w/2,h-105,17,gold,'center')
  }
  const keys=['WASD  Move','Click  Travel','Shift  Sprint',p.horse?'M  Dismount':'M  Mount','E  Interact','Q  Turn','Wheel  Zoom']
  panel(22,h-66,Math.min(861,w-341),44)
  text(keys.join('    '),40,h-38,Math.min(16,(w-380)/51))
}
