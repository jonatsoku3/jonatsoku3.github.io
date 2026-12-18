const projects=[
['tv','JOJODEV_TV','JOJO DEV TV','LIVE TV','#50faff','Next.js · TypeScript · HLS','Browse channels by country and keep the last working catalog when an update fails.','ค้นหาช่องตามประเทศและเปิดรายการช่องล่าสุดที่บันทึกไว้ได้เมื่ออัปเดตไม่สำเร็จ'],
['vision','AI-Quality-Inspection','AI Inspection','VISION','#ffc174','Laravel · FastAPI · Python','Follow a sample part from image upload to a visual review of possible defects.','ทดลองอัปโหลดภาพชิ้นงานจำลองแล้วตรวจตำแหน่งที่อาจมีข้อบกพร่อง'],
['watch','youtubeplue','WatchTogether','REAL TIME','#be9aff','Node.js · Express · Socket.IO','Sync YouTube playback across browsers and pass control to another viewer when the host leaves.','ดู YouTube พร้อมกันหลายเครื่อง เมื่อเจ้าของห้องออก ผู้ชมคนถัดไปควบคุมวิดีโอต่อได้'],
['booking','ChaiLai-Booking-System','ChaiLai Nails','BOOKING','#ff82c7','React · TypeScript · Firebase','Find an available technician, calculate the deposit and check the time slot again at checkout.','เลือกช่าง คำนวณเงินมัดจำ และตรวจเวลาว่างอีกครั้งก่อนยืนยันการจอง'],
['jobs','JobNextU','JobNextU','ANDROID','#a0ffb6','Android · Java · SQLite','Post a job and track an application using two demo accounts on the same device.','ทดลองลงประกาศและติดตามผลสมัครงานผ่านสองบัญชีบนเครื่องเดียวกัน'],
['clean','JONAT-Super-Clean','JONAT Super Clean','WINDOWS','#ff997f','PowerShell · Windows Forms','Review remote access software on Windows and inspect a report before changing settings.','ตรวจสอบรายชื่อโปรแกรมรีโมตบน Windows และอ่านรายงานก่อนเปลี่ยนการตั้งค่า']]
const $=s=>document.querySelector(s)
$('#grid').innerHTML=projects.map(([id,repo,name,kind,color,stack,en,th],i)=>`<a class="card" style="--t:${color}" href="https://github.com/jonatsoku3/${repo}"><span class="meta">0${i+1} / ${kind}</span><img alt="" src="assets/${id}.webp"><h3>${name}</h3><p data-th="${th}">${en}</p><span class="stack">${stack} <span>↗</span></span></a>`).join('')
const trans=[...document.querySelectorAll('[data-th]')]
trans.forEach(el=>el.dataset.en=el.textContent)
function lang(code){
document.documentElement.lang=code
trans.forEach(el=>el.textContent=el.dataset[code])
$('#language').textContent=code==='en'?'TH':'EN'
$('#language').ariaLabel=code==='en'?'Switch to Thai':'Switch to English'
}
$('#language').onclick=()=>lang(document.documentElement.lang==='en'?'th':'en')
function pause(state){
document.body.classList.toggle('still',state)
$('#motion').ariaLabel=state?'Play animation':'Pause animation'
$('#motion').title=$('#motion').ariaLabel
}
pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
$('#motion').onclick=()=>pause(!document.body.classList.contains('still'))
function active(){
const section=window.innerHeight+scrollY>=document.documentElement.scrollHeight-4?'#about':$('#work').getBoundingClientRect().top<innerHeight*.4?'#work':'#top'
document.querySelectorAll('nav a').forEach(x=>x.classList.toggle('active',x.hash===section))}
addEventListener('scroll',active,{passive:true})
active()
