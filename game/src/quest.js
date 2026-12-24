import {sites,caches,dist} from './world.js'
export function journey(shot){
  const state={stage:0,found:new Set(),secrets:new Set(),visited:new Set(),target:sites[0],message:'',timer:0}
  if(shot==='play'||shot==='end'){
    state.stage=1
    state.found=new Set([3,4])
    state.target=sites[1]
  }
  if(shot==='end'){
    state.found=new Set([1,2,3,4,5])
    state.stage=4
    state.target=null
  }
  return state
}
export function announce(q,text){
  q.message=text
  q.timer=4
}
export function chooseShard(q,p){
  q.target=sites.filter((s,i)=>i>0&&i<6&&!q.found.has(i)).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  if(!q.target){q.stage=2;q.target=sites[6]}
}
export function nearby(p,q){
  return sites.find(s=>dist(s,p)<138) || caches.find(c=>!q.secrets.has(c)&&dist(c,p)<110)
}
export function interact(p,q){
  const item=nearby(p,q),i=sites.indexOf(item)
  if(!item)return announce(q,'Move closer to a landmark or a golden chest.')
  if(i<0){
    q.secrets.add(item)
    return announce(q,'Wild honey! Permanent speed boost  •  '+q.secrets.size+' / 4')
  }
  if(!i){
    if(q.stage===3){
      q.stage=4
      q.target=null
      return announce(q,'Ora  “Every window shines again. Ride free, keeper!”')
    }
    if(!q.stage){q.stage=1;chooseShard(q,p)}
    return announce(q,q.stage===4?'Ora  “The lights will remember you.”':'Ora  “Find five scattered lights. Follow the gold or choose your own trail.”')
  }
  if(!q.stage)return announce(q,'Elder Ora knows the secret of these lights.')
  if(i===6){
    if(q.stage!==2)return announce(q,q.stage>2?'The star burns bright.':'Five lights must meet here.')
    q.stage=3
    q.target=sites[0]
    return announce(q,'The shrine awakens! Bring word to Ora.')
  }
  if(q.found.has(i))return announce(q,'This light already travels with you.')
  q.found.add(i)
  chooseShard(q,p)
  announce(q,['','Wind','Salt','Stone','Leaf','Harvest'][i]+' shard claimed  •  '+q.found.size+' / 5')
}
