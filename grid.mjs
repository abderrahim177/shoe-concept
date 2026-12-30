import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox','--disable-gpu-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars'] })
const combos = [
  ['beach',''],
  ['beach','#e4432a'],
  ['beach','#a6e024'],
  ['beach','#4f5ce8'],
  ['beach','#c9a86a'],
  ['midnight',''],
  ['midnight','#4f5ce8'],
  ['street',''],
  ['street','#a6e024'],
]
const out = []
for (const [v,t] of combos) {
  const p = await b.newPage()
  await p.setViewport({ width: 460, height: 300 })
  const q = `?r=1&i=0&v=${v}&yaw=0.45&pitch=0.1&scale=2.6${t?`&t=${encodeURIComponent(t)}`:''}`
  await p.goto('http://localhost:5199/'+q, { waitUntil:'networkidle2' })
  await new Promise(r=>setTimeout(r,2600))
  const f = `/tmp/g_${v}_${t.replace('#','')||'x'}.png`
  await p.screenshot({ path:f }); out.push([f, `${v} ${t||'(none)'}`]); await p.close()
}
console.log(JSON.stringify(out))
await b.close()
