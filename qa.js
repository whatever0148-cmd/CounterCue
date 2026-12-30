const assert = require('node:assert/strict')
const Timing = require('./timing')
const vm = require('node:vm')
const fs = require('node:fs')
// Exercise the actual update, reset and save handlers without rendering or file I/O.
let downloads = []
const nodes = {}
const get = id => nodes[id] ??= {
  validity:{valid:true}, focus(){}, select(){}, setAttribute(key,value){this[key]=String(value)}, style:{setProperty(){}}, classList:{toggle(){}},
  replaceChildren(...items){this.items=items},
  append(item){this.items.push(item)}
}
const context = vm.createContext({
  Sheets:require("./sheets"), Timing, window:{addEventListener(){}}, document:{
    getElementById:get, querySelector(s){if(s==='.bench') return {scrollIntoView(){}}},
    createElement(){return {click(){downloads.push(this.href)}}}
  },
  Blob:class {constructor([data]){this.data=data}},
  URL:{createObjectURL:b=>b.data}, setTimeout(){}
})
const run = code => vm.runInContext(code,context)
run(fs.readFileSync(__dirname+'/app.js','utf8')+
  '\nfunction pause(){} function ruler(){} function bars(){} function sheet(){} function mode(){} function draw(){}')
function check(action, warning){
  run(action)
  const blocked = !!warning
  const line = get('status').items[1].textContent
  console.log(action, line)
  if(blocked) assert.equal(line,warning)
  for(const id of ['save','fixed']) assert.equal(get(id).disabled,blocked)
  downloads=[]
  get('save').onclick()
  assert.equal(downloads.length,blocked?0:1)
  if(!blocked){
    const output=Timing.parse(downloads[0])
    assert.deepEqual(output.map(c=>c.text),Array.from(run('sample'),c=>c.text))
    assert.deepEqual(Timing.audit(output,15,run('limit')).flat(),[])
    assert.equal(Timing.repair(output,15,run('limit')).movement,0)
  }
}
check('reset()')
check(" $('duration').value=7; update()", 'Cues 1 to 6 need 10.335 s, have 7.000 s. Deficit 3.335 s.')
check(" $('duration').value=10.334; update()", 'Cues 1 to 6 need 10.335 s, have 10.334 s. Deficit 0.001 s.')
check(" $('duration').value=10.335; update()")
check('reset(); locks.add(1); update()', 'Locked cue 2 needs 2.400 s, has 1.100 s. Deficit 1.300 s.')
check('reset()')
check("load([{start:0,end:100,text:'abc'}],'single',0.1)", 'Cue 1 needs 0.200 s, has 0.100 s. Deficit 0.100 s.')
check("load([{start:0,end:200,text:'a'},{start:50,end:150,text:'b'},{start:100,end:200,text:'c'},{start:150,end:300,text:'d'}],'reverse',1); locks.add(0); locks.add(3); update()", 'Cues 2 to 3 have reversed bounds by 0.050 s. Total deficit 0.184 s.')
console.log('PASS 8 controlled handler cases')
// Real caption track, with the actual 8,148-frame video at 60 fps.
context.track = Timing.parse(fs.readFileSync(__dirname+'/CounterCue.srt','utf8'))
run("load(track,'CounterCue.srt',135.8)")
assert.equal(run('issues.filter(i=>i.length).length'),41)
assert.equal(run('plan.movement'),82524)
assert.equal(run('Timing.audit(plan.output,15,limit).flat().length'),0)
const review = () => get('status').items.find(x=>x?.textContent?.startsWith('Review cue'))
assert.equal(review()?.textContent,'Review cue 74 · start 1.586 s earlier')
review().onclick()
assert.equal(run('now'),run('plan.output[73].start'))
run("$('rate').value=17;update()")
assert.equal(review().textContent,'Review cue 22 · start 0.524 s earlier')
run("load([{start:0,end:2000,text:'Clear'}],'clean',3)")
assert.equal(review(),undefined)
run("reset();locks.add(1);update()")
assert.equal(review(),undefined)
run("reset()")
assert.equal(review().textContent,'Review cue 2 · end 1.300 s later')
review().onclick()
assert.equal(run('now'),4799)
console.log('PASS review jump, changed reading pace, clean and blocked states, end boundary')

// Exercise the same handlers as the dialog, including a failed paste and retry.
const modal=get('sheetsDialog')
modal.showModal=()=>{modal.open=true}
modal.close=()=>{modal.open=false}
const click=id=>get(id).onclick()
const saved=()=>{
  downloads=[]
  click('save')
  assert.equal(downloads.length,1)
  return Timing.parse(downloads[0])
}
click('sheetsOpen')
click('sheetsExample')
assert.equal(modal.open,false)
assert.equal(run('limit'),18000)
assert.equal(run('issues.filter(v=>v.length).length'),4)
assert.equal(run('plan.movement'),2167)
const spanish=saved()
assert.deepEqual(spanish.map(c=>c.text),[
  'Mira la Luna.','Pasa entre la Tierra y el Sol.','Su sombra cae sobre la Tierra.',
  'El cielo se oscurece.','Un anillo de luz rodea la Luna.','Ese brillo es la corona.'
])
assert.deepEqual(Timing.audit(spanish,15,18000).flat(),[])
click('english')
assert.equal(run('plan.movement'),2834)
click('spanish')
assert.deepEqual(saved(),spanish)
run("load(Timing.parse('1\\n00:00:00,500 --> 00:00:02,500\\nGood day.'),'Club.srt',8);locks.add(0);$('rate').value=12;update()")
click('sheetsOpen')
assert.equal(get('sheetsExample').hidden,true)
downloads=[]
click('downloadSheet')
const template=downloads[0]
assert.match(template,/Good day\.\t=GOOGLETRANSLATE\(D2,"en","es"\)\t$/)
get('sheetPaste').value=template
click('loadSheet')
assert.match(get('sheetError').textContent,/F2/)
assert.equal(modal.open,true)
assert.equal(saved()[0].text,'Good day.')
get('sheetPaste').value=template+'Buenos días.'
click('loadSheet')
assert.equal(modal.open,false)
assert.equal(run('limit'),8000)
assert.equal(get('rate').value,12)
assert(run('locks.has(0)'))
assert.equal(get('name').textContent,'Club-es.srt')
assert.deepEqual(saved(),[{start:500,end:2500,text:'Buenos días.'}])
click('english')
assert.equal(saved()[0].text,'Good day.')
run("load([{start:0,end:2000,text:'=1'}],'unsafe',3)")
click('sheetsOpen')
for(const id of ['copySheet','downloadSheet']) assert.equal(get(id).disabled,true)
console.log('PASS Spanish example, 4 flagged cues, 2167 ms shift, approval retry, duration, settings, locks and bilingual downloads')

async function checkCopy(){
  click('reset')
  click('sheetsOpen')
  let clipboard
  context.navigator={clipboard:{writeText(data){clipboard=data}}}
  await click('copySheet')
  assert.equal(clipboard,run('Sheets.template(sample)'))
  context.navigator={}
  await click('copySheet')
  assert.equal(get('manualCopy').hidden,false)
  assert.equal(get('manualCopy').value,clipboard)
  console.log('PASS simulated clipboard and manual fallback')
}
checkCopy().catch(error=>{console.error(error);process.exitCode=1})
