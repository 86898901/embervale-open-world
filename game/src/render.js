import {c,box,gradient,oval,poly,line,glow,diamond,local} from './paint.js'
import {scenery,sites,caches,bridges,river,dist,clamp} from './world.js'
import {ground} from './terrain.js'
import {drawObject} from './landmarks.js'
import {travelerSprite} from './characters.js'
export function camera(p,w,h){
  const horizon=h*.30,focal=760*p.zoom
  function project(o){
    const d=(p.y-o.y)*p.face,z=focal/(760+d)
    return {x:w/2+(o.x-p.x)*p.face*z,y:horizon+345*z,z,d}
  }
  function pick(x,y){
    const z=Math.max(.18,(y-horizon)/345)
    return {x:p.x+(x-w/2)*p.face/z,y:p.y-(focal/z-760)*p.face}
  }
  return {project,pick,w,h,horizon,focal}
}
function mountains(p,w,h,t,night){
  box(gradient(0,h,'#4056a2','#e38197','#ffbd73','#ffec93'),0,0,w,h+1)
  const sx=w*.62-p.x*.04
  glow(sx,126,190,'#ffdf79');oval('#fff7bc',sx,126,47)
  for(let i=0;i<29;i++){
    const x=(i*193+t*4)%(w+400)-200,y=51+Math.sin(i*32)*62
    poly('#ffe0aa77',x-93,y,x-23,y-6,x+9,y-15,x+62,y-4,x+141,y)
  }
  for(let j=0;j<3;j++){
    const color=['#ad6585','#734977','#463d67'][j]
    for(let i=-4;i<w/145+5;i++){
      const x=i*156-p.x*(j+1)*.04,y=90+j*52+Math.cos(i*43+j*68)*37
      poly(color,x-185,h+1,x-54,y+44,x,y,x+29,y+37,x+42,y+31,x+181,h+1)
      if(!j)poly('#ffd5a6',x-58,y+47,x,y,x+29,y+37,x+3,y+24,x-12,y+37,x-10,y+19)
    }
  }
  for(let i=0;i<70;i++){
    const x=i*w/69
    poly('#403758',x-22,h,x,h-18-13*Math.sin(i*31),x+22,h)
  }
  box('rgba(15,18,68,'+night*.76+')',0,0,w,h)
  for(let i=0;i<100;i++)oval('rgba(255,255,212,'+night+')',i*351%w,i*217%142,1.4)
  for(let i=0;i<6;i++){
    const x=w*.4+i*24+Math.sin(t*.3)*65,y=63+Math.sin(i)*13
    line('#462f51',2,x-7,y,x,y+4,x+7,y)
  }
}
function trail(cam,p,path,t){
  let rest=0,a=p
  for(const b of path){
    const length=dist(a,b)
    for(;rest<length;rest+=36){
      const u=rest/length
      const {x,y,z}=cam.project({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u})
      if(z<=0||y>cam.h)continue
      oval('#79301e',x,y,12*z,9*z)
      glow(x,y,12*z)
      oval('#ffffac',x,y-2,9*z,6*z)
    }
    rest-=length;a=b
  }
}
export function render(p,q,cam,path,t,hour){
  const {w,h,horizon,focal,project}=cam
  const night=clamp(.32-.68*Math.cos((hour-12)*Math.PI/12),0,1)
  mountains(p,w,horizon,t,night)
  ground(c,p,w,h,horizon,focal)
  box(gradient(horizon,horizon+148,'#df889b','#faa38155','#ffbb6600'),0,horizon,w,148)
  for(const x of bridges)for(const d of [-1,1]){
    for(let i=-2;i<2;i++){
      const a=project({x:x+d*94,y:river(x)+95*i}),b=project({x:x+d*94,y:river(x)+95*(i+1)})
      if(a.z>0&&b.z>0)line('#642f29',10*a.z,a.x,a.y-47*a.z,b.x,b.y-47*b.z)
    }
  }

  const visible=[]
  for(const o of scenery){
    if(Math.abs(o.x-p.x)>w*2.8+300)continue
    const {x,y,z,d}=project(o)
    const small=['stone','grass','flowers','wheat'].includes(o.type)
    if(small&&Math.abs(o.x-p.x)>w/2/z+32)continue
    if(z<=0||d>(small?1150:3300)||x< -260*z||x>w+260*z||y>h+(small?24:430))continue
    if(o.type==='cache'&&q.secrets.has(caches.find(a=>a.x===o.x)))continue
    visible.push({x,y,z,d,o,small})
  }
  visible.sort((a,b)=>b.d-a.d)
  for(const {x,y,z,d,o,small} of visible){
    c.globalAlpha=clamp(1-(d-800)/3000,.25,1)
    if(!small&&d<0&&Math.abs(x-w/2)<166*z)continue
    local(x,y,z*o.size,()=>{
      if(!small)oval('#331c393e',20,0,o.type==='post'?24:78,14)
      drawObject(o,t,q)
    })
    c.globalAlpha=1
  }
  box('rgba(21,18,73,'+night*.58+')',0,0,w,h)
  for(const {x,y,z,o,d} of visible){
    if(o.type==='post'&&d>0)glow(x,y-116*z*o.size,26*z)
    const i=sites.indexOf(o)
    if(q.stage===1&&i>0&&i<6&&!q.found.has(i)){
      const sy=y-(74+Math.sin(t*3)*7)*z
      glow(x,sy,74*z,'#37fff6')
      diamond(x,sy,21*z,'#19e7ef');diamond(x,sy,12*z,'#eaffff')
    }
  }
  trail(cam,p,path,t)
  const y=horizon+345*p.zoom
  oval('#30152e66',w/2,y,44*p.zoom,12)
  local(w/2,y,p.zoom,()=>travelerSprite(p,t))
  for(let i=0;i<68;i++){
    const x=(i*173+t*13+Math.sin(i+t)*15)%w,y=h-(i*73+t*21)%(h*.8)
    const r=1.5+Math.sin(t*2+i)
    glow(x,y,6*r);oval('#fff698',x,y,r)
  }
}
