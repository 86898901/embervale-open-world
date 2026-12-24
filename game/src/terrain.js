import {roads,bridges,random,river} from './world.js'
const atlas=document.createElement('canvas')
atlas.width=atlas.height=3400
const g=atlas.getContext('2d',{willReadFrequently:true})
g.translate(1700,1700)
g.scale(.5,.5)
g.fillStyle='#859531'
g.fillRect(-3400,-3400,6800,6800)
for(let i=0;i<16000;i++){
  g.fillStyle=['#ebc63355','#285b3a44','#a7be4355','#24624133'][i%4]
  g.beginPath()
  g.ellipse(random()*6800-3400,random()*6800-3400,random()*145,random()*76,0,0,7)
  g.fill()
}
g.lineCap=g.lineJoin='round'
function stroke(path,color,width){
  g.beginPath()
  for(const {x,y} of path)g.lineTo(x,y)
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
}
for(const [w,color] of [[209,'#b3a037'],[183,'#c48a42'],[169,'#e7aa58'],[142,'#f0b866']]){
  for(const path of roads)stroke(path,color,w)
}
for(let i=0;i<100000;i++){
  g.fillStyle=i%2?'#ffff9d33':'#63312629'
  g.fillRect(random()*6000-3000,random()*6000-3000,random()*16,random()*7)
}
const stream=[]
for(let x=-3400;x<=3400;x+=10)stream.push({x,y:river(x)})
for(const [w,color] of [[338,'#825530'],[306,'#503a3a'],[280,'#96efe1'],[264,'#30c7c2'],[218,'#138ba4'],[132,'#156e96']])stroke(stream,color,w)
for(let i=0;i<3500;i++){
  const x=random()*6600-3300
  g.fillStyle=i%2?'#abfff888':'#1c427466'
  g.fillRect(x,river(x)+random()*265-133,random()*52,random()*6)
}
for(const x of bridges){
  for(let i=-10;i<10;i++){
    const y=river(x)+i*20
    g.fillStyle='#492b32';g.fillRect(x-98,y,196,20)
    g.fillStyle=i%2?'#b96536':'#cd8042';g.fillRect(x-97,y,194,18)
    g.fillStyle='#ffb75a';g.fillRect(x-97,y,194,3)
  }
}
export function ground(c,p,w,h,horizon,focal){
  c.fillStyle='#728237';c.fillRect(0,horizon,w,h)
  c.save()
  if(p.face<0){c.translate(w,0);c.scale(-1,1)}
  for(let y=Math.floor(horizon)+1;y<h;y++){
    const z=(y-horizon)/345
    const depth=focal/z-760
    const span=w/z/2
    const height=focal/690/z/z
    c.drawImage(atlas,1700+p.x/2-span/2,1700+(p.y-depth*p.face)/2-height/2,span,height,0,y,w,1)
  }
  c.restore()
}
