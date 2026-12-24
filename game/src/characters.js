import {c,poly,oval,line,box,glow,local,diamond} from './paint.js'
const ink='#271e34',boot='#452338'
export function lantern(x,y,z=1){
  local(x,y,z,()=>{
    box(ink,-10,-18,20,29,4)
    box('#ff9929',-7,-14,14,21,3)
    glow(0,-5,48)
    box('#fff6a4',-4,-11,8,15,3)
    poly(ink,-12,-16,0,-25,12,-16)
    diamond(0,14,3,'#ffc452')
  })
}
export function horse(step){
  for(let i of [-1,1]){
    line(ink,11,i*22,-35,i*24+step,-8,i*25+step,0)
    line('#ac5433',9,i*21,-37,i*24+step,-11)
  }
  oval(boot,0,-49,33,34)
  oval('#b55c37',0,-54,31,29)
  oval('#e9934c',-5,-59,24,19)
  poly(ink,10,-60,14,-97,24,-122,30,-104,42,-118,40,-97,63,-83,56,-64,38,-68,27,-35)
  poly('#b75a35',20,-63,29,-100,59,-82,54,-68,35,-72,28,-46)
  poly('#ffda96',40,-92,59,-82,55,-77)
  oval(ink,39,-85,3)
  line('#572737',4,53,-86,47,-70,5,-55)
  poly(ink,-6,-48,8,-48,11,-15,step*2,-2,-10,-13)
  box('#f5bc58',-9,-40,18,5)
}
export function travelerSprite(p,t){
  const step=Math.sin(p.stride)*5
  if(p.horse)local(0,0,1.24,()=>horse(step))
  local(0,(p.horse?-58:0)-Math.abs(step)*.6,1,()=>{
    for(const d of [-1,1]){
      box(ink,d*14-7,-37,15,35+d*step,5)
      box('#ae5532',d*14-7,-19,15,6)
    }
    line(ink,9,12,-60,38,-44,42,-48)
    line(boot,4,43,-49,68,-40)
    lantern(68,-21,.85)
    poly(ink,-17,-73,18,-73,30,-20,-5,-11,-34,-20)
    poly('#bd2634',-16,-71,17,-70,26,-24,-6,-15,-30,-22)
    poly('#ff5432',-17,-64,6,-65,-13,-23,-30,-22)
    line('#ffbf59',3,-29,-24,-5,-17,25,-25)
    poly('#fe412b',-9,-69,-47,-70+step,-76,-56+step,-59,-56,-63,-49,-41,-60,0,-60)
    box(ink,-17,-62,34,34,7)
    box('#a55a30',-14,-59,28,26,4)
    box('#de8d47',-14,-59,28,12,4)
    diamond(0,-47,4,'#ffe17a')
    oval(ink,0,-84,26,24)
    poly('#cb2b35',-25,-79,-19,-103,0,-117,21,-102,25,-78,0,-65)
    poly('#ff5736',-25,-79,-19,-103,0,-117,9,-94,-3,-77)
    line('#ffb74e',3,-23,-77,0,-67,22,-77)
    diamond(0,-86,5,'#ffdf84')
  })
}
export function elder(){
  poly('#382e54',-34,0,-19,-74,19,-74,34,0)
  line('#efb952',4,-26,-5,0,-65,26,-5)
  oval('#ffb072',0,-78,24)
  oval('#fff0c9',0,-62,23,22)
  for(const x of [-9,9])oval(ink,x,-80,3)
  poly('#453056',-42,-90,-16,-107,0,-143,18,-103,43,-90)
  line('#ffbf53',5,-26,-98,23,-98)
  line(boot,6,39,0,41,-117)
  lantern(41,-109)
}
