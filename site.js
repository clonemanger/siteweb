const get = id => document.getElementById(id)
function setDark(enabled) {
 document.body.classList.toggle('dark',enabled)
 get('theme').setAttribute('aria-pressed',String(enabled))
 get('theme').innerHTML=enabled?'☀':'<svg><use href="#moon"/></svg>'
}
try { setDark((localStorage.fugitTheme || (matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark') } catch {}
get('theme').onclick=()=>{
 const dark=!document.body.classList.contains('dark')
 setDark(dark)
 try { localStorage.fugitTheme=dark?'dark':'light' } catch {}
}
function menu(open){
 get('nav').classList.toggle('open',open)
 get('menu').setAttribute('aria-expanded',String(open))
}
get('menu').onclick=()=>menu(!get('nav').classList.contains('open'))
get('nav').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
get('cp').onclick=async()=>{
 try {await navigator.clipboard.writeText(get('hash').textContent);get('cp').textContent='Copié ✓'}
 catch {const range=document.createRange();range.selectNodeContents(get('hash'));getSelection().removeAllRanges();getSelection().addRange(range);get('cp').textContent='Texte sélectionné'}
 setTimeout(()=>get('cp').textContent='Copier',2000)
}
if(location.protocol!=='file:') fetch('version.json',{cache:'no-store'}).then(r=>r.json()).then(v=>{
 if(!/^[a-f0-9]{64}$/.test(v.sha256)||v.packageName!=='com.fugit.temp'||!(v.sizeBytes>0))return
 if(!/^\d+\.\d+\.\d+$/.test(v.versionName) || !Array.isArray(v.notes))return
 const url='https://github.com/clonemanger/siteweb/releases/download/v'+v.versionName+'/Fugit.apk'
 if(v.apkUrl!==url)return
 document.querySelectorAll('[data-apk]').forEach(el=>el.href=url)
 document.querySelectorAll('[data-version]').forEach(el=>el.textContent='v'+v.versionName)
 document.querySelectorAll('[data-size]').forEach(el=>el.textContent=(v.sizeBytes/1e6).toFixed(2).replace('.',',')+' Mo')
 get('hash').textContent=v.sha256
 get('notes').replaceChildren(...v.notes.map(t=>{const li=document.createElement('li');li.textContent=t;return li}))
}).catch(()=>{})
