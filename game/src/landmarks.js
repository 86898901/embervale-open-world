import {stamp,box,c,diamond,glow,oval,poly,line,local,gradient} from './paint.js'
import {lantern,elder} from './characters.js'
const wood='#502c33',slate='#33304a',cream='#ffda8a'
function windowPane(x,y){
  box(wood,x-16,y-22,32,44,5)
  box('#ffad30',x-12,y-18,24,36,4)
  glow(x,y,52)
  box('#ffe575',x-10,y-15,20,30)
  line(wood,3,x,y-17,x,y+17)
  line(wood,3,x-12,y,x+12,y)
}
function cottage(){
  box(wood,-126,-130,252,130)
  box('#db8a52',-117,-126,146,120)
  box('#9f4940',39,-124,78,118)
  box(wood,65,-230,26,87)
  box('#ed8750',61,-233,34,10)
  poly(slate,-154,-118,-54,-241,58,-241,149,-118)
  poly('#9f3540',-140,-133,-54,-237,57,-237,138,-133)
  for(let i=0;i<6;i++)line('#d75138',6,-56+i*13,-234+i*18,56+i*13,-234+i*18)
  poly(wood,-151,-118,-54,-248,55,-118)
  poly('#f9ba64',-126,-120,-53,-221,28,-120)
  line('#ff8844',7,-153,-119,-54,-246,53,-120)
  box(wood,-79,-82,51,82,15)
  diamond(-41,-36,4,cream)
  windowPane(-54,-160);windowPane(-98,-62);windowPane(0,-62);windowPane(79,-62)
  lantern(29,-101,.8)
}
function tower(t,beacon){
  const height=beacon?560:341
  poly(wood,-111,0,-60,-height,60,-height,111,0)
  poly('#ffcf89',-102,-4,-53,-height,55,-height,103,-4)
  poly('#bb6952',38,0,23,-height,55,-height,103,-4)
  if(beacon){
    for(let i=1;i<4;i++)box('#b1353e',-110+i*13,-120*i,220-i*26,60)
    box(slate,-85,-580,170,37)
    box(wood,-57,-668,114,88)
    box('#ffe578',-46,-663,92,77)
    glow(0,-630,210)
    poly('#ffe99055',0,-630,Math.sin(t)*880,-780,Math.sin(t)*880,-580)
  }
  const y=beacon?-670:-330
  poly(wood,-103,y,0,y-131,103,y)
  poly('#d4442d',-103,y,0,y-131,35,y)
  line(wood,5,0,y-122,0,y-171)
  poly('#ef4227',0,y-170,80,y-150,0,y-138)
  box(wood,-31,-93,62,93,19)
  windowPane(0,-165)
  if(beacon)return
  local(0,-322,1,()=>{
    c.rotate(t*.39+.44)
    for(let i=0;i<4;i++){
      c.rotate(Math.PI/2)
      box(wood,-8,-252,16,252)
      box(wood,0,-251,57,171)
      box('#fff1bf',4,-246,48,161)
      for(let j=-220;j<-80;j+=28)box('#bc7545',4,j,48,4)
    }
    oval(wood,0,0,29);oval('#ffaf4b',0,0,16)
  })
}
function arch(lit,shrine){
  for(const d of [-1,1]){
    const x=115*d
    box(slate,x-32,-239,64,239)
    for(let i=0;i<6;i++)box('#86677a',x-31,-236+i*40,45,37)
    box('#483551',x-48,-25,96,25)
    box('#483551',x-48,-252,96,25)
    if(shrine)lantern(x,-149,1.6)
  }
  box(slate,-170,-279,340,36)
  if(!shrine)return
  poly(wood,-233,-313,-124,-301,0,-394,124,-301,233,-313,168,-261,-168,-261)
  line('#f56735',10,-227,-311,-124,-298,0,-394,124,-298,227,-311)
  for(let j=0;j<3;j++)box(slate,-96+j*20,-21-j*21,192-j*40,21)
  diamond(0,-186,52,lit?'#ffad26':'#635472')
  diamond(0,-186,35,lit?'#fffbc4':'#2d2548')
  if(lit){glow(0,-185,220);diamond(0,-186,25,'#fffdd2')}
}
function canopy(seed,sacred){
  box(wood,-14,-170,28,170)
  line(wood,12,-61,-156,0,-76,65,-173)
  for(let i=0;i<12;i++){
    const x=65*Math.sin(i*2.4+seed*6),y=-139-i*8+22*Math.cos(i*5)
    const colors=sacred?['#611d48','#c62c52','#ff7780']:seed<.55?['#933333','#e75128','#ff9331']:['#a8461d','#fa8815','#ffcf36']
    oval(colors[0],x,y,46,41);oval(colors[1],x-5,y-10,43,37)
    poly(colors[2],x-46,y-11,x-34,y-38,x-6,y-48,x+25,y-36,x-17,y-26)
  }
}
function paintObject(o,t,q){
  switch(o.type){
    case 'elder':elder();break
    case 'house':cottage();break
    case 'mill':tower(t,false);break
    case 'beacon':tower(t,true);break
    case 'ruins':arch(false,false);break
    case 'shrine':arch(q.stage>=3,true);break
    case 'farm':cottage();break
    case 'forest':local(0,0,2,()=>canopy(o.seed,true));break
    case 'oak':canopy(o.seed,false);break
    case 'pine':
      box(wood,-12,-80,24,80)
      for(let i=0;i<4;i++){
        const y=-32-i*52,w=85-i*14
        poly('#123e42',-w,y,0,y-137,w,y,0,y-12)
        poly('#237065',-w,y,0,y-137,15,y-32,-23,y-44)
        poly('#4a946a',-w,y,0,y-137,-23,y-60)
      }break
    case 'post':
      box(wood,-12,-110,24,110)
      box('#bc6434',-10,-105,8,105)
      box(slate,-16,-107,32,10)
      lantern(0,-116,1.35);break
    case 'fence':
      box(wood,0,-66,11,66);box('#a35a36',0,-51,98,12);break
    case 'cache':
      
      box(wood,-33,-47,66,47,6)
      box('#ffb833',-33,-30,66,6);diamond(0,-25,10,cream);glow(0,-24,65);break
    case 'wheat':case 'flowers':case 'grass':{
      const flower=o.type==='flowers',wheat=o.type==='wheat'
      for(let i=-1;i<=1;i++){
        const x=i*8,y=-(wheat?49:10+o.seed*10)+i*3
        poly(wheat?'#ffc644':i===1?'#b5b83d':'#437039',x-4,0,x+i*5,y,x+2,0)
        if(flower||wheat)oval(wheat?'#ffae28':o.seed<.5?cream:'#ff502d',x+i*5,y,4,wheat?10:4)
      }break
    }
    case 'stone':oval(o.seed>.5?'#ffe1a18c':'#b3674188',0,0,8,3)
  }
}
const dimensions={
  house:[320,260],oak:[242,332],pine:[188,344],post:[134,196],
  grass:[40,36],flowers:[40,38],stone:[22,12],wheat:[40,76]
}
export function drawObject(o,t,q){
  const size=dimensions[o.type]
  if(!size)return paintObject(o,t,q)
  const variant=['oak','grass','flowers','stone'].includes(o.type)?Math.floor(o.seed*16):0
  stamp(o.type+variant,...size,()=>paintObject({...o,seed:(variant+.5)/16},t,q))
}
