const projects=[
['tv','JOJODEV_TV','JOJO DEV TV','LIVE TV','#50faff','Next.js · TypeScript · HLS','Browse channels by country and keep the last working catalog when an update fails.','ค้นหาช่องตามประเทศและเปิดรายการช่องล่าสุดที่บันทึกไว้ได้เมื่ออัปเดตไม่สำเร็จ'],
['vision','AI-Quality-Inspection','AI Inspection','VISION','#ffc174','Laravel · FastAPI · Python','Follow a sample part from image upload to a visual review of possible defects.','ทดลองอัปโหลดภาพชิ้นงานจำลองแล้วตรวจตำแหน่งที่อาจมีข้อบกพร่อง'],
['watch','youtubeplue','WatchTogether','REAL TIME','#be9aff','Node.js · Express · Socket.IO','Sync YouTube playback across browsers and pass control to another viewer when the host leaves.','ดู YouTube พร้อมกันหลายเครื่อง เมื่อเจ้าของห้องออก ผู้ชมคนถัดไปควบคุมวิดีโอต่อได้'],
['booking','ChaiLai-Booking-System','ChaiLai Nails','BOOKING','#ff82c7','React · TypeScript · Firebase','Find an available technician, calculate the deposit and check the time slot again at checkout.','เลือกช่าง คำนวณเงินมัดจำ และตรวจเวลาว่างอีกครั้งก่อนยืนยันการจอง'],
['jobs','JobNextU','JobNextU','ANDROID','#a0ffb6','Android · Java · SQLite','Post a job and track an application using two demo accounts on the same device.','ทดลองลงประกาศและติดตามผลสมัครงานผ่านสองบัญชีบนเครื่องเดียวกัน'],
['clean','JONAT-Super-Clean','JONAT Super Clean','WINDOWS','#ff997f','PowerShell · Windows Forms','Review remote access software on Windows and inspect a report before changing settings.','ตรวจสอบรายชื่อโปรแกรมรีโมตบน Windows และอ่านรายงานก่อนเปลี่ยนการตั้งค่า'],
['pos','Chujai-Bar-POS','Chujai Bar POS','RETAIL','#5af9c4','Next.js · TypeScript · IndexedDB','Apply a promotion at checkout, review past orders and track stock in a browser database.','คิดเงินพร้อมโปรโมชัน ดูยอดขายย้อนหลัง และจัดการสต๊อกผ่านฐานข้อมูลในเบราว์เซอร์'],
['reel','AI-Reels-Factory','AI Reels Factory','VIDEO','#ff85ba','Python · FastAPI · FFmpeg','Turn a topic into a short video with a Thai script, narration and captions. Preview the result before downloading.','เปลี่ยนหัวข้อเป็นคลิปสั้นพร้อมบทพูด เสียงบรรยาย และคำบรรยายภาษาไทย ดูตัวอย่างก่อนดาวน์โหลดได้'],
['taro','Taro-Live-Queue','Taro Live Queue','STREAMING','#f6c07a','Node.js · JavaScript · OBS','Manage a live reading queue from a Thai control panel. The OBS overlay shows viewers whose turn is next.','จัดคิวดูไพ่ผ่านแผงควบคุมภาษาไทย แล้วแสดงคิวถัดไปให้ผู้ชมไลฟ์เห็นผ่าน OBS'],
['track',null,'AGRI-TRACK','REPORTING','#56ebff','PHP · JavaScript · Google Drive','Track provincial submissions by reporting period so coordinators can see which areas still need to send their forms.','ติดตามการส่งแบบฟอร์มรายจังหวัดตามรอบรายงาน เพื่อดูว่าพื้นที่ใดยังส่งข้อมูลไม่ครบ'],
['form',null,'Formlock','DOCUMENTS','#c7a3ff','JavaScript · PDF.js · OCR','Place editable fields and tables over a scanned form, then preview the printed layout against the original.','วางช่องกรอกข้อมูลและตารางบนเอกสารสแกน แล้วตรวจตำแหน่งกับแบบฟอร์มต้นฉบับก่อนพิมพ์'],
['farm',null,'Agri Phitsanulok','AGRICULTURE','#a0ff93','PHP · MySQL · JavaScript','Organize provincial data on farming households and land use alongside flood and drought reports.','รวบรวมข้อมูลครัวเรือนเกษตรและการใช้ที่ดินในพิษณุโลก พร้อมรายงานสถานการณ์น้ำท่วมและภัยแล้ง'],
['pcap',null,'CyberSentinel','NETWORKS','#ff877f','Python · Flask · Scapy','Review recorded network traffic offline and summarize suspicious activity in a local dashboard.','วิเคราะห์ไฟล์บันทึกการรับส่งข้อมูลเครือข่ายแบบออฟไลน์ แล้วสรุปเหตุการณ์น่าสงสัยบนแดชบอร์ดในเครื่อง']]
const $=s=>document.querySelector(s)
function projectCard([id,repo,name,kind,color,stack,en,th],index){
  const tag=repo?'a':'article'
  const link=repo?' href="https://github.com/jonatsoku3/'+repo+'"':''
  const label=repo?'<span aria-hidden="true">↗</span>':'<span data-th="โค้ดส่วนตัว">Private code</span>'
  return `<${tag} id="project-${id}" class="card" style="--t:${color}"${link}>
    <span class="meta">${String(index+1).padStart(2,'0')} / ${kind}</span>
    <img alt="" src="assets/${id}.webp">
    <h3>${name}</h3>
    <p data-th="${th}">${en}</p>
    <span class="stack">${stack} ${label}</span>
  </${tag}>`
}
projects.forEach((project,i)=>$(project[1]?'#grid':'#stories').insertAdjacentHTML('beforeend',projectCard(project,i)))
const trans=[...document.querySelectorAll('[data-th]')]
trans.forEach(el=>el.dataset.en=el.textContent)
function lang(code){
document.documentElement.lang=code
trans.forEach(el=>el.textContent=el.dataset[code])
updateLabels()
$('#language').textContent=code==='en'?'TH':'EN'
$('#language').ariaLabel=code==='en'?'Switch to Thai':'Switch to English'
}
$('#language').onclick=()=>lang(document.documentElement.lang==='en'?'th':'en')
const motionPref=matchMedia('(prefers-reduced-motion: reduce)')
const picker=$('#theme')
const styles=[...picker.options].map(o=>o.value)
const thumbs=styles.map((key,i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img alt="" src="assets/melon-'+key+'.webp">'
 btn.onclick=()=>{ choose(key) }
 $('#scenes').append(btn)
 return btn
})
const effects=$('.effects')
for(let i=0;i<36;i++){
 const speck=document.createElement('i')
 speck.style.cssText='left:'+(i*89%100)+'%;top:'+(i*37%100)+'%;animation-duration:'+(3+i%6)+'s;animation-delay:-'+(i*3.37%9)+'s'
 effects.append(speck)
}
let rotation, automatic=true
function updateLabels(){
  const th=document.documentElement.lang==='th'
  thumbs.forEach((btn,i)=>{btn.title=picker.options[i].textContent;btn.ariaLabel=btn.title})
  const still=document.body.classList.contains('still')
  sound.ariaPressed=String(enabled)
  sound.title=sound.ariaLabel=th?(enabled?'ปิดเสียง':'เปิดเสียงและดูฉากแปลงร่าง'):(enabled?'Mute sound':'Enable sound and play transformation')
  picker.ariaLabel=th?'เลือกธีม':'Choose theme'
  $('#motion').ariaLabel=th?(still?'เล่นแอนิเมชัน':'หยุดแอนิเมชัน'):(still?'Play animation':'Pause animation')
  $('#motion').title=$('#motion').ariaLabel
  $('#auto').ariaPressed=String(automatic)
  $('#auto').title=th?'วนธีมอัตโนมัติ':'Rotate themes automatically'
  $('#auto').textContent=th?'ออโต้':'Auto'
  document.body.classList.toggle('manual',!automatic)
}
function showTheme(name){
  document.body.dataset.theme=name
  picker.value=name
  thumbs.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(styles[i]===name)))
  const art=$('.visual img')
  art.src='assets/melon-'+name+'.webp'
  const actor=$('.visual .dial')
  actor.innerHTML='<svg viewBox="0 0 508 508" width="508" height="508" aria-hidden="true">'+melonRig(name,art.getAttribute('src'))+'</svg>'
}
const portal=$('#morph')
const film=$('#film'),sound=$('#sound')
let frame, pending, context, source, enabled=false
const tracks=new Map()
function stopSound(){
  if(source)source.stop()
  source=null
}
function loadTrack(name){
  if(!tracks.has(name)){
    tracks.set(name,fetch('assets/sound/'+name+'.mp3').then(r=>r.arrayBuffer())
      .then(data=>context.decodeAudioData(data)).catch(()=>{tracks.delete(name);return null}))
  }
  return tracks.get(name)
}
async function score(name,clock){
  if(!enabled||!clock)return
  const clip=await loadTrack(name)
  if(!enabled||pending?.clock!==clock||document.hidden)return
  if(!clip){
    enabled=false
    updateLabels()
    return
  }
  const offset=clock.currentTime/1000
  if(offset>=clip.duration)return
  source=context.createBufferSource()
  source.buffer=clip
  source.connect(context.destination)
  source.start(0,offset)
}
function finish(){
  cancelAnimationFrame(frame)
  stopSound()
  if(pending&&!pending.switched)showTheme(pending.name)
  pending=null
  portal.hidden=true
  film.replaceChildren()
}
function transformTo(name){
  finish()
  const from=styles.indexOf(document.body.dataset.theme),to=styles.indexOf(name)
  if(from===to||motionPref.matches||document.body.classList.contains('still')||document.hidden){
    showTheme(name)
    return
  }
  portal.hidden=false
  film.innerHTML='<svg viewBox="-304 -300 608 600" preserveAspectRatio="xMidYMid meet" style="overflow:visible">'+transformation(from,to)+'</svg>'
  const clock=film.querySelector('.nova'+to+'stage').getAnimations()[0]
  pending={name,clock,switched:false}
  score(name,clock)
  function advance(){
    if(!clock||clock.playState==='finished'||clock.currentTime>=2600)return finish()
    if(clock.currentTime>=1300&&!pending.switched){
      showTheme(name)
      pending.switched=true
    }
    frame=requestAnimationFrame(advance)
  }
  advance()
}
function nextScene(){
  if(!document.hidden&&!pending&&scrollY<innerHeight*.35)
    transformTo(styles[(picker.selectedIndex+1)%styles.length])
}
sound.onclick=async()=>{
  enabled=!enabled
  updateLabels()
  if(!enabled)return stopSound()
  try{
    context??=new AudioContext()
    await context.resume()
    if(!enabled)return
    const next=styles[(picker.selectedIndex+1)%styles.length]
    const clip=await loadTrack(next)
    if(!enabled)return
    if(!clip)throw Error('Unavailable audio')
    styles.forEach(loadTrack)
    if(!pending&&!motionPref.matches&&!document.body.classList.contains('still')&&scrollY<innerHeight*.35){
      pause(false)
      transformTo(next)
    }
  }catch{
    enabled=false
    updateLabels()
  }
}
$('#skip').onclick=finish
addEventListener('keydown',e=>{if(e.key==='Escape'&&pending)finish()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()})
addEventListener('scroll',()=>{if(pending&&scrollY>innerHeight*.45)finish()},{passive:true})
function pause(state){
  if(state)finish()
  clearInterval(rotation)
  document.body.classList.toggle('still',state)
  updateLabels()
  if(!state && automatic)rotation=setInterval(nextScene,12000)
}
function choose(name){
  automatic=false
  transformTo(name)
  pause(document.body.classList.contains('still'))
}
$('#auto').onclick=()=>{
  automatic=!automatic
  pause(false)
}
showTheme(motionPref.matches?'cyber':'toon')
pause(motionPref.matches)
picker.onchange=()=>choose(picker.value)
$('#motion').onclick=()=>pause(!document.body.classList.contains('still'))
motionPref.onchange=()=>{finish();pause(motionPref.matches)}
for(const name of styles){const art=new Image();art.src='assets/melon-'+name+'.webp'}
function active(){
const section=window.innerHeight+scrollY>=document.documentElement.scrollHeight-4?'#about':$('#work').getBoundingClientRect().top<innerHeight*.4?'#work':'#top'
document.querySelectorAll('nav a').forEach(x=>x.classList.toggle('active',x.hash===section))}
addEventListener('scroll',active,{passive:true})
active()
