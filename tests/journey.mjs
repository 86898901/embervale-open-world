import assert from 'node:assert/strict'
import {sites,dist,caches} from '../game/src/world.js'
import {traveler,rideTo,move} from '../game/src/player.js'
import {journey,interact} from '../game/src/quest.js'
import {passable} from '../game/src/navigation.js'

for(const horse of [false,true]){
  const p=traveler(),q=journey()
  p.horse=horse
  const keys=new Set(['shift'])
  function visit(site){
    rideTo(p,site)
    for(let i=0;i<15000&&p.path.length;i++){
      move(p,keys,q,.013)
      assert(passable(p.x,p.y))
    }
    assert(dist(p,site)<25,site.name||'honey chest')
    interact(p,q)
  }
  visit(sites[1])
  assert.equal(q.found.size,0)
  visit(sites[0])
  visit(sites[6])
  assert.equal(q.stage,1)
  for(const i of [4,4,3,1,2,5])visit(sites[i])
  assert.equal(q.found.size,5)
  assert.equal(q.stage,2)
  visit(sites[6])
  assert.equal(q.stage,3)
  visit(sites[0])
  assert.equal(q.stage,4)
  for(const chest of caches)visit(chest)
  assert.equal(q.secrets.size,4)
  console.log(horse?'Mounted journey passed':'Walking journey passed')
}
