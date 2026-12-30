const $ = id => document.getElementById(id)
const sample = [
  [500,2700,'Watch the Moon.'],
  [2400,3500,'It passes between Earth and the Sun.'],
  [5100,7400,'Its shadow falls on Earth.'],
  [7800,9400,'The sky grows dark.'],
  [9200,10500,'A ring of light surrounds the Moon.'],
  [13300,17100,'That glow is the corona.']
].map(([start,end,text]) => ({start,end,text}))
let seed = 91
const random = () => (seed = seed*16807%2147483647)/2147483647
$('stars').innerHTML = Array.from({length:205},(_,i) => {
  const x=random()*800, y=random()*400, r=random()*1.4
  return i%14 ? '<circle fill="#e7e6ff" cx="'+x+'" cy="'+y+'" r="'+r+'" opacity=".6"/>' :
    '<path fill="#fff2c6" transform="translate('+x+' '+y+')" d="M0 -7L1 -1 6 0 1 1 0 7 -1 1 -6 0 -1 -1Z"/>'
}).join('')
$('rays').innerHTML = Array.from({length:300},(_,i) =>
  '<path transform="rotate('+i*1.2+')" d="M0 110V'+(115+random()*35+(i%10?0:30))+'" stroke="'+(i%3?'#ff9544':'#ffe2a1')+'" stroke-width="'+(i%4?1:2)+'"/>').join('')

let english, spanish, sourceName
let cues, plan, limit, span, now, original, frame, last, visible, issues
const locks = new Set()
const sec = ms => (ms/1000).toFixed(3)
const clock = ms => Timing.stamp(ms).slice(ms>=3600000?0:3).replace(',','.')
const shift = ms => (ms>0?'+':'')+sec(ms)
const el = (tag,text) => {
  const node = document.createElement(tag)
  node.textContent = text
  return node
}
function pause(){
  cancelAnimationFrame(frame)
  frame = null
  $('play').setAttribute('aria-label','Play')
  $('play').querySelector('path').setAttribute('d','M6 3v18l15-9z')
}
function draw(){
  $('clock').textContent = $('position').textContent = clock(now)
  $('seek').value = now
  $('seek').setAttribute('aria-valuetext',sec(now)+' seconds')
  $('needle').style.left = now/span*100+'%'
  const fraction = now/span
  $('moon').setAttribute('cx',511-222*fraction)
  $('moon').setAttribute('cy',142+56*fraction)
  const active = []
  const track = original ? cues : plan.output
  track.forEach((c,i) => { if (now>=c.start && now<c.end) active.push(i) })
  const key = active.join(',')
  if (key === visible) return
  visible = key
  $('caption').replaceChildren(...active.map(i=>{
    const line = el('div','')
    line.append(el('span',track[i].text))
    return line
  }))
  for (const row of document.querySelectorAll('.active')) row.classList.remove('active')
  active.forEach(i=>$('rows').children[i].classList.add('active'))
}
function mode(raw){
  original = raw
  $('raw').setAttribute('aria-pressed',raw)
  $('fixed').setAttribute('aria-pressed',!raw)
  $('monitor').textContent = (raw ? 'Original' : 'Repaired')+(english===sample?'':' · Test scene')
  visible = null
  draw()
}
function animate(time){
  now = Math.min(span,Math.round(time-last))
  draw()
  if (now >= span) pause()
  else frame = requestAnimationFrame(animate)
}
$('play').onclick = () => {
  if (frame) return pause()
  if (now>=span) now = 0
  last = performance.now()-now
  $('play').setAttribute('aria-label','Pause')
  $('play').querySelector('path').setAttribute('d','M5 3h5v18H5zM14 3h5v18h-5z')
  frame = requestAnimationFrame(animate)
}
$('seek').oninput = () => { pause(); now = +$('seek').value; draw() }
$('raw').onclick = () => mode(true)
$('fixed').onclick = () => mode(false)
function bars(id,track){
  $(id).replaceChildren(...track.map((c,i)=>{
    const bar = el('div',(c.end-c.start)/span*$('plot').clientWidth > 29 ? String(i+1).padStart(2,'0') : '')
    bar.className = 'track'+(id==='source' && issues[i].length?' issue':'')
    if (i && c.start < track[i-1].end) bar.style.borderLeft = '2px solid #873414'
    bar.style.left = c.start/span*100+'%'
    bar.style.width = (c.end-c.start)/span*100+'%'
    return bar
  }))
}
function sheet(){
  const times = c => c ? clock(c.start)+'–'+clock(c.end) : 'Blocked'
  $('rows').replaceChildren(...cues.map((c,i)=>{
    const row = el('div',''), fixed = plan.output?.[i]
    row.className = 'row'
    const jump = el('button',''), content = el('span',c.text)
    jump.className = 'jump'
    if (issues[i].length) content.append(el('small',issues[i].join(' + ')))
    jump.append(el('b',String(i+1).padStart(2,'0')),content)
    jump.onclick = () => {
      pause()
      now = (original ? c : fixed).start
      draw()
      document.querySelector('.bench').scrollIntoView({block:'start'})
    }
    row.append(jump)
    const labels = [times(c),times(fixed)]
    const delta = fixed ? shift(fixed.start-c.start)+' / '+shift(fixed.end-c.end) : 'N/A'
    labels.push(delta)
    labels.forEach((v,j)=>{
      const label = el('span',v)
      label.dataset.title = ['Original','Repaired','Shift (s)'][j]
      label.setAttribute('aria-label',label.dataset.title+' '+v)
      row.append(label)
    })
    const lock = el('button','')
    lock.className = 'lock'
    lock.setAttribute('aria-label','Lock original times for cue '+(i+1))
    lock.setAttribute('aria-pressed',locks.has(i))
    lock.innerHTML = '<svg aria-hidden="true"><use href="#'+(locks.has(i)?'lock':'open')+'"/></svg>'
    lock.onclick = () => {
      if (locks.has(i)) locks.delete(i)
      else locks.add(i)
      update()
      $('rows').children[i].lastChild.focus({preventScroll:true})
    }
    row.append(lock)
    return row
  }))
}
function ruler(){
  const n = Math.max(1,Math.min(9, Math.floor($('plot').clientWidth/(span>=3600000?80:50))))
  const step = [1,2,5,10,20,50,100,200,500,1000,2000,3000,5000,10000,15000,30000,60000,120000,300000,600000,900000,1800000,3600000,7200000,18000000,36000000,72000000,180000000,360000000].find(v=>v>=span/n)
  $('ruler').replaceChildren()
  for(let t=0;t+step<=span;t+=step){
    const label = el('span',step<1000 ? Number(sec(t))+'s' : clock(t).split('.')[0])
    label.style.left = t/span*100+'%'
    $('ruler').append(label)
  }
}
window.addEventListener('resize',()=>{
  ruler()
  bars('source',cues)
  bars('result',plan.output||[])
})
$('seek').onkeydown = event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return
  event.preventDefault()
  pause()
  now = Math.max(0, Math.min(span,now+(event.key==='ArrowRight'?1:-1)*(event.shiftKey?1:100)))
  draw()
}
// Ask for a human sync check at the boundary that moved furthest.
function reviewShift(status) {
  let delta = 0, index, edge
  plan.output.forEach((cue,i)=>{
    for (const key of ['start','end']) {
      const change = cue[key]-cues[i][key]
      if (Math.abs(change) <= Math.abs(delta)) continue
      delta = change
      index = i
      edge = key
    }
  })
  if (!delta) return
  const label = 'Review cue '+(index+1)+' · '+edge+' '+sec(Math.abs(delta))+' s '+(delta<0?'earlier':'later')
  const review = el('button', label)
  review.className = 'review'
  review.onclick = ()=>{
    pause()
    const cue = plan.output[index]
    now = edge==='start' ? cue.start : cue.end-1
    mode(false)
    $('fixed').focus({preventScroll:true})
    document.querySelector('.bench').scrollIntoView({block:'start'})
  }
  status.append(review)
}
function update(){
  pause()
  const rate = +$('rate').value
  limit = Math.round(+$('duration').value*1000)
  const valid = $('rate').validity.valid && $('duration').validity.valid
  span = Math.max(valid?limit:0,...cues.map(c=>c.end))
  now = Math.min(span,now)
  issues = Timing.audit(cues,rate||15,valid?limit:span)
  plan = valid ? Timing.repair(cues,rate,limit,locks) : {}
  const status = $('status')
  status.className = plan.output?'':'bad'
  if (!valid) status.replaceChildren(el('strong','Check settings'),'Use 0.001 to 359999.999 seconds and a whole reading limit from 1 to 100.')
  else if (!plan.output) {
    status.replaceChildren(el('strong',sec(plan.errors[0].deficit)+' s short'))
    plan.errors.forEach(e=>{
      const plural = e.region.startsWith('Cues ')
      const have = plural ? ' have ' : ' has '
      const detail = e.available<0
        ? have+'reversed bounds by '+sec(-e.available)+' s. Total deficit '
        : (plural?' need ':' needs ')+sec(e.need)+' s,'+have+sec(e.available)+' s. Deficit '
      status.append(el('div',e.region+detail+sec(e.deficit)+' s.'))
    })
    status.append(locks.size?'Check locks, duration or reading limit.':'Extend the duration or raise the reading limit.')
  } else {
    const flagged = issues.filter(v=>v.length).length
    status.replaceChildren(el('strong',flagged ? flagged+(flagged===1?' flagged cue repaired':' flagged cues repaired') : 'All cues fit'),
      el('div','Minimum total shift '+sec(plan.movement)+' s across starts and ends.'),
      el('div',cues.length===1?'Caption text preserved.':'All '+cues.length+' captions kept in order.'))
    reviewShift(status)
  }
  $('save').disabled = $('fixed').disabled = !plan.output
  $('seek').max = span
  $('rows').classList.toggle('long',span>=3600000)
  $('length').textContent = '/ '+clock(span)
  $('size').textContent = cues.length+(cues.length===1?' cue':' cues')
  ruler()
  $('plot').style.setProperty('--limit',(valid ? limit/span*100 : 100)+'%')
  $('length').title = 'Preview includes the original and repaired tracks'
  bars('source',cues)
  bars('result',plan.output||[])
  sheet()
  mode(!plan.output)
}
function load(c,name,duration){
  cues=english=c
  sourceName=name
  spanish=null
  $('languages').hidden=true
  $('caption').lang=$('rows').lang='en'
  $('sheetPaste').value=''
  $('name').textContent=name
  $('duration').value=duration
  $('rate').value=15
  locks.clear()
  now=c[0].start
  update()
}
function reset(){ load(sample,'Solar eclipse.srt',18); now=3100; draw() }
$('duration').oninput = $('rate').oninput = update
$('reset').onclick = reset
const dialog = document.querySelector('dialog')
$('import').onclick = () => {
  pause()
  $('file').value = $('paste').value = $('error').textContent = ''
  dialog.showModal()
}
$('paste').oninput = () => { $('file').value='' }
$('file').onchange = () => { if ($('file').files.length) $('paste').value='' }
$('apply').onclick = async () => {
  try {
    const file = $('file').files[0]
    if (file && file.size>4000000) throw Error('Please choose a file under 4 MB.')
    const parsed = Timing.parse(file ? await file.text() : $('paste').value)
    load(parsed,file?.name||'Pasted subtitles.srt',Math.max(...parsed.map(c=>c.end))/1000)
    dialog.close()
  } catch(error){ $('error').textContent=error.message }
}
$('save').onclick = () => {
  if (!plan.output) return
  download(Timing.serialize(plan.output),'application/x-subrip',$('name').textContent.replace(/\.srt$/i,'')+'-repaired.srt')
}
function download(data,type,name){
  const a = el('a','')
  a.href=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}

const sheetsDialog = $('sheetsDialog')
function language(es){
  cues = es ? spanish : english
  $('caption').lang=$('rows').lang=es?'es':'en'
  $('name').textContent = es ? sourceName.replace(/\.srt$/i,'')+'-es.srt' : sourceName
  $('english').setAttribute('aria-pressed',!es)
  $('spanish').setAttribute('aria-pressed',es)
  update()
}
$('english').onclick = ()=>language(false)
$('spanish').onclick = ()=>language(true)
function setSpanish(track,origin){
  spanish=track
  $('origin').textContent=origin
  $('languages').hidden=false
  language(true)
  sheetsDialog.close()
  $('spanish').focus()
}
$('sheetsOpen').onclick = ()=>{
  pause()
  $('sheetSource').textContent=sourceName+' · '+english.length+' English cues'
  $('rangeLabel').textContent='Paste A1:F'+(english.length+1)+' back here'
  $('sheetsExample').hidden=$('fixtureNote').hidden=english!==sample
  $('manualCopy').hidden=true
  $('manualCopy').value=$('sheetError').textContent=$('copyStatus').textContent=''
  let problem=''
  try { Sheets.template(english) } catch(error){ problem=error.message }
  $('copySheet').disabled=$('downloadSheet').disabled=!!problem
  $('copyStatus').textContent=problem
  sheetsDialog.showModal()
  sheetsDialog.scrollTop=0
}
$('sheetsExample').onclick = ()=>{
  if (english===sample) setSpanish(Sheets.fixture(sample),'Local reviewed example · Eclipse')
}
$('copySheet').onclick = async ()=>{
  const data=Sheets.template(english)
  try {
    await navigator.clipboard.writeText(data)
    $('copyStatus').textContent='Copied. Paste into A1 of a blank sheet.'
  } catch {
    $('copyStatus').textContent='Clipboard unavailable. Copy the selected template manually.'
    $('manualCopy').hidden=false
    $('manualCopy').value=data
    $('manualCopy').focus()
    $('manualCopy').select()
  }
}
$('downloadSheet').onclick = ()=>download(Sheets.template(english),'text/tab-separated-values','CounterCue-en-es.tsv')
$('sheetPaste').oninput = ()=>{ $('sheetError').textContent='' }
$('loadSheet').onclick = ()=>{
  try {
    const track=Sheets.approved($('sheetPaste').value,english)
    setSpanish(track,'Spanish from column F · Local copy')
  } catch(error){
    $('sheetError').textContent=error.message
    $('sheetPaste').focus()
  }
}
reset()
