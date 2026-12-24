export const canvas=document.querySelector('canvas')
export let c=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
export function box(color,x,y,w,h,r=0){
  c.fillStyle=color
  if(!r)return c.fillRect(x,y,w,h)
  c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
export function oval(color,x,y,w,h=w){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()
}
export function poly(color,...v){
  c.beginPath()
  for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
  c.fillStyle=color;c.fill()
}
export function line(color,width,...v){
  c.beginPath()
  for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
export function glow(x,y,r,color='#ffb334'){
  const g=c.createRadialGradient(x,y,1,x,y,r)
  g.addColorStop(0,color+'ef');g.addColorStop(1,color+'00')
  oval(g,x,y,r)
}
export function gradient(top,bottom,...colors){
  const g=c.createLinearGradient(0,top,0,bottom)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
export function diamond(x,y,r,color){
  poly(color,x,y-r*1.4,x+r,y,x,y+r*1.4,x-r,y)
}
export function local(x,y,z,fn){
  c.save();c.translate(x,y);c.scale(z,z);fn();c.restore()
}

// Bake static artwork once. Each variation retains its own silhouette and palette.
const stamps=new Map()
export function stamp(key,w,h,paint){
  let sheet=stamps.get(key)
  if(!sheet){
    sheet=document.createElement('canvas')
    sheet.width=w;sheet.height=h
    const screen=c
    c=sheet.getContext('2d',{willReadFrequently:true})
    c.translate(w/2,h-8)
    try {paint()} finally {c=screen}
    stamps.set(key,sheet)
  }
  c.drawImage(sheet,-w/2,8-h)
}
