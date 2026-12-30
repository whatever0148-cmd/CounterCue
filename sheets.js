const Sheets = (() => {
  const header = ['Cue','Start ms','End ms','English','Spanish draft','Approved Spanish']
  const example = [
    'Mira la Luna.',
    'Pasa entre la Tierra y el Sol.',
    'Su sombra cae sobre la Tierra.',
    'El cielo se oscurece.',
    'Un anillo de luz rodea la Luna.',
    'Ese brillo es la corona.'
  ]
  const formula = row => '=GOOGLETRANSLATE(D'+row+',"en","es")'
  function safe(text, cell){
    if (/[\p{Cc}\p{Zl}\p{Zp}]/u.test(text))
      throw Error(cell+' must be one line without tabs or control characters.')
    const visible = text.normalize('NFKC').replace(/^[\s\p{Cf}\p{M}]+/u,'')
    if (!visible) throw Error(cell+' is empty. Enter reviewed text.')
    if (/^[=+@\-'−]/.test(visible))
      throw Error(cell+' starts with a formula or unsafe prefix. Use plain caption text.')
  }
  const quote = text => text.includes('"') ? '"'+text.replaceAll('"','""')+'"' : text
  function template(source){
    const rows = source.map(({start,end,text},i)=>{
      safe(text,'D'+(i+2))
      if (![start,end].every(Number.isSafeInteger) || start<0 || end<=start)
        throw Error('Invalid timing in cue '+(i+1)+'.')
      return [i+1,start,end,quote(text),formula(i+2),''].join('\t')
    })
    return [header.join('\t'),...rows].join('\n')
  }

  // Sheets may wrap a cell in quotes and double literal quotes inside it.
  function table(input){
    if (input.length>6000000) throw Error('Paste up to 6 million characters.')
    const data = input.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').replace(/\n$/,'')
    const rows = []
    let row = [], pos = 0
    while (true){
      let value = ''
      if (data[pos]==='"'){
        pos++
        while (true){
          if (pos===data.length) throw Error('Unclosed quote in row '+(rows.length+1)+'.')
          if (data[pos++]!=='"') value+=data[pos-1]
          else if (data[pos]==='"') { value+='"'; pos++ }
          else break
        }
        if (pos<data.length && !/[\t\n]/.test(data[pos])) throw Error('Check quotes in row '+(rows.length+1)+'.')
      } else {
        const start = pos
        while (pos<data.length && !/[\t\n]/.test(data[pos])) pos++
        value = data.slice(start,pos)
      }
      row.push(value)
      if (row.length>6) throw Error('Copy only columns A through F.')
      if (data[pos]!=='\t'){
        if (row.length!==6) throw Error('Row '+(rows.length+1)+' needs six cells. Include Approved Spanish in F.')
        rows.push(row)
        if (rows.length>1501) throw Error('Use up to 1,500 cues.')
        row=[]
      }
      if (pos===data.length) return rows
      pos++
    }
  }
  function approved(input,source){
    const [titles,...rows] = table(input)
    if (header.some((h,i)=>titles[i]!==h)) throw Error('Include the original header row starting at A1.')
    if (rows.length!==source.length) throw Error('Copy the header and exactly '+source.length+' cue rows.')
    return source.map(({start,end,text},i)=>{
      const [cue,b,c,d,e,f] = rows[i], r = i+2
      if (cue!==String(i+1)) throw Error('A'+r+' must be cue '+(i+1)+'. Restore the original order.')
      if (b!==String(start) || c!==String(end)) throw Error('Restore the original integer times in B'+r+' and C'+r+'.')
      safe(d,'D'+r)
      if (d!==text) throw Error('D'+r+' must match the original English exactly.')
      if (e && e!==formula(r)) safe(e,'E'+r)
      safe(f,'F'+r)
      if (/^#(N\/A|REF!|VALUE!|ERROR!|DIV\/0!|NAME\?|NUM!|NULL!)/i.test(f.trim()))
        throw Error('Replace the spreadsheet error in F'+r+' with reviewed Spanish.')
      return {start,end,text:f}
    })
  }
  function fixture(source){
    if (source.length!==example.length) throw Error('Use the eclipse example.')
    const filled = template(source).split('\n').map((line,i)=>i ? line+example[i-1] : line)
    return approved(filled.join('\n'),source)
  }
  return {template,approved,fixture}
})()
if (typeof module !== 'undefined') module.exports = Sheets
