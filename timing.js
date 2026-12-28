const Timing = (() => {
  const pad = (n, length = 2) => String(n).padStart(length, '0')
  function stamp(ms) {
    return pad(Math.floor(ms / 3600000)) + ':' + pad(Math.floor(ms / 60000) % 60) + ':' + pad(Math.floor(ms / 1000) % 60) + ',' + pad(ms % 1000, 3)
  }
  function parse(source) {
    const blocks = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/^\n+|\n+$/g, '').split(/\n(?:[ \t]*\n)+/)
    if (source.length > 1000000 || blocks.length > 1500) throw Error('Use up to 1 million characters and 1,500 cues.')
    const time = t => t.split(/[:,]/).reduce((v, n, i) => v * (i === 3 ? 1000 : 60) + Number(n), 0)
    return blocks.map((block, i) => {
      const lines = block.split('\n')
      if (/^\d+\s*$/.test(lines[0])) lines.shift()
      const parts = lines.shift().trim().split(/\s+-->\s+/)
      const text = lines.join('\n')
      if (parts.length !== 2 || parts.some(t => !/^\d{2}:[0-5]\d:[0-5]\d,\d{3}$/.test(t)) || !text.trim() || /\n\d+\n\d\d:\d\d:\d\d,\d{3} -->/.test(text))
        throw Error('Check cue ' + (i + 1) + '. Use HH:MM:SS,mmm --> HH:MM:SS,mmm, text and a blank line between cues.')
      const [start, end] = parts.map(time)
      if (end <= start) throw Error('Cue ' + (i + 1) + ' must end after it starts.')
      return {start, end, text}
    })
  }
  const serialize = cues => cues.map(({start,end,text},i) => [i+1, stamp(start)+' --> '+stamp(end),text].join('\r\n')).join('\r\n\r\n') + '\r\n'
  const count = cue => Array.from(cue.text).length
  const minimum = (cue, rate) => Math.ceil(count(cue)*1000/rate)
  function audit(cues, rate, limit) {
    const issues = cues.map(c => [
      ...(c.end-c.start < minimum(c,rate) ? ['Fast'] : []),
      ...(c.end > limit ? ['Past end'] : [])
    ])
    let far = 0
    cues.forEach((c,i) => {
      if (i && cues[far].end > c.start) {
        if (!issues[far].includes('Conflict')) issues[far].push('Conflict')
        issues[i].push('Conflict')
      }
      if (c.end > cues[far].end) far = i
    })
    return issues
  }
  // L1 isotonic regression. Replace a larger slope breakpoint with each
  // observation, then trace backwards to choose the earliest optimum.
  function fit(targets, lo, hi) {
    const sorted = []
    const result = targets.map(t => {
      const at = sorted.findIndex(v => v > t)
      if (at < 0) sorted.push(t)
      else {
        sorted.splice(at, 0, t, t)
        sorted.pop()
      }
      return sorted.at(-1)
    })
    for (let i = result.length - 1; i >= 0; i--) {
      hi = Math.max(lo, Math.min(hi, result[i]))
      result[i] = hi
    }
    return result
  }
  function repair(cues, rate, limit, locks = new Set()) {
    const output = cues.map(c => ({...c}))
    const errors = []
    let first = 0, lo = 0
    // Subtract cumulative reading time so all boundary constraints become
    // nondecreasing order. Locks separate independent bounded problems.
    for (let i = 0; i <= cues.length; i++) {
      const lock = cues[i]
      if (lock && !locks.has(i)) continue
      const hi = lock ? lock.start : limit
      const offsets = [], targets = []
      let width = 0
      for (let j = first; j < i; j++) {
        offsets.push(width)
        targets.push(cues[j].start-width)
        width += minimum(cues[j],rate)
        offsets.push(width)
        targets.push(cues[j].end-width)
      }
      if (width > hi-lo) {
        const region = first === i ? 'Locked boundary after cue '+i : first+1 === i ? 'Cue '+i : 'Cues '+(first+1)+' to '+i
        errors.push({region, need:width, available:hi-lo, deficit:width-(hi-lo)})
      } else {
        fit(targets,lo,hi-width).forEach((v,k) => {
          output[first+Math.floor(k/2)][k%2 ? 'end' : 'start'] = v+offsets[k]
        })
      }
      if (lock) {
        const need = minimum(lock,rate), available = lock.end-lock.start
        if (need > available) errors.push({region:'Locked cue '+(i+1),need,available,deficit:need-available})
        first = i+1
        lo = lock.end
      }
    }
    if (errors.length) return {errors}
    const movement = output.reduce((sum,c,i) => sum+Math.abs(c.start-cues[i].start)+Math.abs(c.end-cues[i].end),0)
    return {errors, output, movement}
  }
  return {parse,serialize,stamp,repair,audit,count,minimum}
})()
if (typeof module !== 'undefined') module.exports = Timing
