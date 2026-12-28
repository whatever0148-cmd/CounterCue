// Run with node test.js. Enumerate every legal schedule on a tiny time grid.
const assert = require('node:assert/strict')
const T = require('./timing')
const make = (start,end,text='x') => ({start,end,text})
const source = [make(5,2600,'One\nTwo'),make(2450,7000,'🌙 café <b>')]
assert.deepEqual(T.parse('\uFEFF'+T.serialize(source)),source)
assert.equal(T.minimum(make(0,1,'🌙a'),15),134)
for(const s of ['', '00:60:00,000 --> 00:61:00,000\nX','00:00:01,000 --> 00:00:01,000\nX','00:00:01,000 --> 00:00:02,000\n']) assert.throws(()=>T.parse(s))
assert.equal(T.repair([make(0,1100,'It passes between Earth and the Sun.')],15,18000,new Set([0])).errors[0].deficit,1300)
assert.equal(T.repair([make(0,1500),make(1000,2000)],15,3000,new Set([0,1])).errors[0].deficit,500)
assert.equal(T.repair([make(0,1500)],15,1000,new Set([0])).errors[0].deficit,500)
assert.deepEqual(T.audit([make(0,500),make(500,1000)],2,1000),[[],[]])
const inputs=[]
for(let a=0;a<5;a++){
  for(let b=a+1;b<=5;b++) inputs.push(make(a*10,b*10))
}
let tested=0, feasible=0
function oracle(cues,locks,i=0,lo=0){
  if(i===cues.length) return 0
  let best=Infinity
  const c=cues[i]
  for(let a=lo;a<50;a+=10){
    for(let b=a+10;b<=50;b+=10){
      if(locks.has(i) && (c.start!==a || c.end!==b)) continue
      best=Math.min(best,Math.abs(c.start-a)+Math.abs(c.end-b)+oracle(cues,locks,i+1,b))
    }
  }
  return best
}
for(const a of inputs) for(const b of inputs) for(const c of inputs){
  for(let mask=0;mask<8;mask++){
    const cues=[a,b,c],locks=new Set([0,1,2].filter(i=>mask & (1<<i)))
    const result=T.repair(cues,100,50,locks)
    const cost=oracle(cues,locks)
    assert.equal(result.movement??Infinity,cost)
    if(result.output){
      feasible++
      assert.equal(T.audit(result.output,100,50).flat().length,0)
      for(const i of locks)assert.deepEqual(result.output[i],cues[i])
    }else assert(result.errors.every(e=>e.deficit>0))
    tested++
  }
}
console.log('PASS',tested,'grid cases,',feasible,'feasible,',tested-feasible,'infeasible. Parser, export, Unicode, exact fit and lock checks passed.')
