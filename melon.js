  const melonHeads=[
    'M137 143Q128 104 172 59Q172 13 191 0Q201 -3 225 30Q275 9 342 50Q387 19 383 52L374 96Q397 164 365 179Q361 211 309 218Q217 248 169 182L157 155Z',
    'M121 186Q86 144 144 81Q158 -36 207 32Q277 -1 337 47Q404 -17 381 96Q408 159 382 207L357 249Q315 273 250 263L118 234Z',
    'M148 228Q130 196 175 139Q176 45 223 111Q265 84 317 117Q366 74 349 161Q381 209 350 235L343 256Q279 278 214 280Q165 270 160 229Z',
    'M146 194Q127 165 174 113Q181 12 226 75Q275 44 319 83Q373 26 351 119Q390 187 361 207L345 263Q250 241 164 252Z',
    'M135 231Q94 175 122 111Q134 137 148 141L162 117Q144 8 211 86L238 72L248 -10H270L283 76Q306 81 322 96Q368 42 357 122L377 161L401 118Q406 177 381 233L361 287L268 306L158 299Z',
    'M183 155Q185 115 216 84Q228 -32 281 49Q331 29 384 75Q458 1 436 120Q468 175 430 212Q379 286 316 282Q257 273 197 192Z'
  ]
// One local coordinate system per portrait. Joint transforms are relative to
// the pivot of their parent (airframe, head, jaw, visor, etc.).
function melonRig(theme, source, embedded=false) {
  const index=['toon','cyber','retro','divine','thai','heroes'].indexOf(theme)
  const prefix='melon'+index
  let defs='', rules='', serial=0
  const group=(attrs,body)=>'<g '+attrs+'>'+body+'</g>'
  const at=(x,y,body)=>group('transform="translate('+x+' '+y+')"',body)
  const path=(d,f,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
  const line=(d,s,w=1)=>path(d,'none',s,w)
  const circle=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
  const times=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
  const ring=(r,c,w,dash)=>'<circle r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'
  const pose=(x,y,a=0,k=1)=>'translate('+x+'px,'+y+'px) rotate('+a+'deg) scale('+k+')'
  function motion(body,duration,keys,ease='ease-in-out',offset=0) {
    const id=prefix+'a'+serial++
    rules+='@keyframes '+id+'{'+keys+'}.'+id+'{animation:'+id+' '+duration+'s '+ease+' '+offset+'s infinite}'
    return group('class="'+id+'"',body)
  }
  function joint(x,y,body,duration,stops,ease,offset){
    const keys=stops.map(([t,...p])=>t+'%{transform:'+pose(...p)+'}').join('')
    return at(x,y,motion(at(-x,-y,body),duration,keys,ease,offset))
  }
  function clip(shape,body){
    const id=prefix+'c'+serial++
    defs+='<clipPath id="'+id+'">'+path(shape,'white')+'</clipPath>'
    return group('clip-path="url(#'+id+')"',body)
  }
  function glow(color,key) {
    const id=prefix+key
    defs+='<radialGradient id="'+id+'"><stop stop-color="'+color+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient>'
    return 'url(#'+id+')'
  }
  const white='#fffbe6', gold='#ffdb64', cyan='#5cffff', ink='#1b101e'
  const shine=glow(white,'shine'),blue=glow('#28ffff','blue'),fire=glow('#ffad21','sun')
  const image='<use href="#'+prefix+'source"/>'
  const flash=(x,y,r,delay=0,color=white)=>at(x,y,motion(
    circle(0,0,r,shine)+path('M0 -'+r+'L2 -2 '+r+' 0 2 2 0 '+r+' -2 2 -'+r+' 0 -2 -2Z',color),
    3.2,'0%,20%,55%,100%{opacity:0;transform:scale(.2)}34%{opacity:1;transform:scale(1) rotate(35deg)}','ease-in-out',delay))
  function spin(x,y,body,time){
    return at(x,y,motion(body,Math.abs(time),'to{transform:rotate('+(time<0?-360:360)+'deg)}','linear'))
  }
  function eye(x,y,w,angle,tint){
    const lid=path('M-21 -1Q-6 -18 18 -9L22 3Q11 18-15 9Z',tint)+line('M-16 -1Q-4 10 14 0',ink,3.1)
    return at(x,y,group('transform="rotate('+angle+') scale('+w/40+')"',lid))
  }
  function blink(lids,period){
    return motion(lids,period,'0%,20%,25%,75%,79%,83%,87%,100%{opacity:0}21%,24%,76%,78%,84%,86%{opacity:1}','linear')
  }
  const heads=melonHeads
  // Offsets are authored in the source atlas, including the two-pixel bleed.
  const pivots=[[260,113],[254,134],[254,187],[258,167],[261,181],[320,158]]
  const lids=[
    eye(249,100,35,21,'#f6c99e')+eye(320,115,31,7,'#ffd9b3'),
    eye(237,120,40,23,'#cb9f8c')+eye(325,128,29,12,'#126e75'), '',
    eye(251,129,32,16,'#d3a882')+eye(319,139,23,4,'#d2ad96'),
    eye(250,161,36,14,'#e7ba8d')+eye(327,171,20,5,'#d5a785'),
    eye(304,128,35,24,'#ffd7a7')+eye(380,143,26,-7,'#ffd5ac')
  ]
  const tongues=[
    [273,156,'M250 161Q263 139 279 161Q302 161 289 187Q270 218 254 187Z'],
    [281,190,'M256 191Q277 175 299 197Q314 228 281 228Q258 214 256 191Z'],
    [274,226,'M255 227Q267 211 278 229Q299 226 289 249Q268 269 255 227Z'],
    [286,187,'M266 190Q272 174 289 181Q313 182 300 210Q279 225 266 190Z'],
    [292,221,'M270 223Q279 202 296 222Q319 218 311 244Q286 267 270 223Z'],
    [329,204,'M308 197Q326 187 338 201Q363 198 347 226Q325 251 308 197Z']
  ]
  const moves=[
    [[0,0,0,-3,1.07],[26,2,3,3,1.08],[50,0,-3,1,1.07],[72,-3,1,-4,1.08],[100,0,0,-3,1.07]],
    [[0,0,0,1,1.06],[22,0,0,1,1.06],[32,3,1,4,1.08],[54,3,1,4,1.08],[72,-2,-3,-3,1.075],[100,0,0,1,1.06]],
    [[0,0,0,-2,1.07],[27,2,5,2,1.08],[50,0,-2,1,1.07],[78,-2,5,-2,1.07],[100,0,0,-2,1.07]],
    [[0,0,1,2,1.055],[54,0,-4,-2,1.065],[100,0,1,2,1.055]],
    [[0,0,0,0,1.045],[32,0,4,2,1.055],[60,-1,-1,-2,1.05],[100,0,0,0,1.045]],
    [[0,0,0,-1,1.06],[31,-2,3,-2,1.08],[44,3,-2,3,1.095],[64,0,0,1,1.07],[100,0,0,-1,1.06]]
  ]
  let under='',over='',faceFX='',front=''
  const [px,py]=pivots[index]
  const [tx,ty,mouth]=tongues[index]
  const pant=at(tx,ty,motion(at(-tx,-ty,clip(mouth,image)),[.81,1.1,.56,1.56,1.36,.83][index],
    '0%,100%{transform:scale(1.02,1.02)}54%{transform:rotate(2deg) scale(1.05,1.18)}'))
  // Scene-specific actions follow.
  if(theme==='toon'){
    const prop=times(3,j=>group('transform="rotate('+120*j+')"',path('M-14 -44Q-37 -144 -11 -215Q25 -212 10 -41Z',white)))
    over+=spin(61,483,group('opacity=".33"',prop),.64)+flash(59,451,24)+flash(366,318,18,-1.6)
    const paw='M39 275Q38 251 57 235Q92 219 126 246L145 276Q110 290 72 310Q35 311 39 275Z'
    over+=joint(101,291,clip(paw,image),1.9,[[0,0,0,-1,1.04],[50,-1,-3,4,1.08],[100,0,0,-1,1.04]])
    under+=times(9,j=>at(18+j*61,0,motion(line('M0 0l-28 64',white,1.7),1.5,'0%{transform:translate(70px,-90px);opacity:0}22%{opacity:.8}70%,100%{transform:translate(-190px,540px);opacity:0}','linear',-j*.43)))
    faceFX+=flash(206,60,16,-1.2)
  }
  if(theme==='cyber'){
    faceFX+=spin(327,127,ring(31,cyan,2,'13 7 2 4')+ring(23,cyan,1,'33 49'),3.3)
    faceFX+=motion(circle(327,127,34,blue)+circle(327,127,5,white),3.8,'0%,28%,72%,100%{opacity:.14}41%,51%{opacity:1}')
    faceFX+=motion(path('M329 128L555 44V220Z',blue)+line('M329 128H550',cyan,2),3.8,'0%,29%,71%,100%{opacity:0}35%{opacity:.75;transform:translateY(-2px)}55%{opacity:.85}68%{opacity:.15}','linear')
    over+=motion(line('M0 0H512',cyan,2)+path('M0 0H512V-20H0Z',blue),3.8,'0%,30%{opacity:0}31%{opacity:.6;transform:translateY(25px)}65%{opacity:.48;transform:translateY(410px)}66%,100%{opacity:0}')
    over+=times(5,j=>motion(circle(361+j*9,457-j*2,7,blue),1.3,'0%,100%{opacity:.1}50%{opacity:1}','linear',-j*.16))
  }
  if(theme==='retro'){
    const lenses='M211 159Q221 139 268 162L262 184Q221 205 211 174Z M295 167Q325 157 342 176L340 199Q316 212 294 180Z'
    faceFX+=clip(lenses,motion(path('M0 137H19L-21 211H-40ZM27 137H33L-7 211H-13Z',white),2.35,'0%{opacity:.8;transform:translateX(200px)}45%{opacity:.7;transform:translateX(407px)}46%,100%{opacity:0}'))
    faceFX+=flash(331,177,19,-.13)
    over+=joint(214,386,clip('M93 346L106 321L138 301L161 310Q220 288 279 306L319 295L351 318L358 352L306 364L251 341L169 342L120 352Z',image),2.2,[[0,0,0,-1,1.03],[34,0,1,3,1.045],[75,0,0,-3,1.045],[100,0,0,-1,1.03]])
    over+=motion(circle(182,465,69,shine)+circle(271,465,69,shine),2.2,'0%,42%,58%,100%{opacity:.09}46%,53%{opacity:1}')
    over+=times(14,j=>motion(line('M376 199l3 4',j%2?gold:'#fc41cb',3),.85,'0%{opacity:0;transform:translate(0,0)}30%{opacity:.9}100%{opacity:0;transform:translate('+(28+j*9)+'px,'+(55+j*7)+'px) scale(1.14)}','linear',-j*.23))
  }
  if(theme==='divine'){
    const wing='M0 0Q78 101 123 195L169 248Q52 258 0 329Z'
    const right='M512 35Q427 84 404 158L353 245Q450 249 512 232Z'
    under+=joint(157,248,clip(wing,image),3.8,[[0,0,0,-2,1.09],[48,0,4,5,1.09],[100,0,0,-2,1.09]])
    under+=joint(360,243,clip(right,image),3.8,[[0,0,0,2,1.1],[48,0,4,-5,1.1],[100,0,0,2,1.1]])
    under+=spin(256,121,ring(135,gold,3,'2 6 15 6')+ring(117,white,2,'8 18'),25)
    under+=motion(circle(257,23,145,shine),3.8,'0%,100%{opacity:.15}50%{opacity:.9}')
    over+=flash(359,388,66,-.62)+flash(256,21,55)+flash(124,364,25,-1.45)
    over+=times(8,j=>at(50+j*61,0,motion(path('M0 0Q-19 -12 8 -35Q13 -11 0 0',white),6,'0%{opacity:0;transform:translateY(512px)}35%{opacity:.7}80%,100%{opacity:0;transform:translateY(100px) rotate(200deg)}','linear',-j*.72)))
  }
  if(theme==='thai'){
    faceFX+=flash(259,70,30)+flash(141,180,19,-1.1)+flash(383,177,17,-1.7)
    over+=flash(97,413,45,-.5)+flash(362,440,27,-1.8)
    under+=motion(circle(63,40,29,fire)+circle(63,40,5,gold),4,'0%,100%{opacity:0}40%,48%{opacity:.95}')
    over+=times(13,j=>at((j*103)%502,438+j%3*22,motion(
      path('M0 0Q-13 -10 6 -21Q12 -4 0 0Z',j%3?gold:'#fe643b')+line('M0 0l5-15',white),
      5+j%3,'0%{opacity:0;transform:translateY(58px)}13%{opacity:.88}52%{transform:translate(35px,-150px) rotate(160deg)}100%{opacity:0;transform:translate(-50px,-468px) rotate(490deg)}','ease-in-out',-.63*j)))
    over+=motion(line('M-4 486Q10 392 94 443T188 474Q123 502 84 476M524 313Q432 356 427 453T498 398',gold,2),4,'0%{stroke-dasharray:3 600;opacity:0}18%{opacity:.95}80%{stroke-dasharray:430 600;opacity:.8}100%{opacity:0}')
  }
  if(theme==='heroes'){
    const punch=clip('M7 139Q-2 58 40 45Q58 38 76 43Q112 18 135 40Q196 28 194 113Q201 167 171 188Q141 225 46 192Z',image)
    front+=joint(91,139,punch,3,[[0,0,0,0,1.015],[28,0,0,-1,1.01],[40,19,-6,5,1.36],[46,16,-3,4,1.32],[73,0,0,0,1.03],[100,0,0,0,1.015]])
    front+=motion(at(90,135,ring(143,white,4,'56 16 32 9')+ring(157,gold,3,'14 27')),3,'0%,33%,61%,100%{opacity:0}40%{opacity:.93}60%{opacity:0}')
    over+=times(24,j=>j<3||j>21?'':at(95,134,group('transform="rotate('+j*15+')"',motion(path('M124 -3L460 0L130 3Z',j%2?gold:white),3,'0%,32%,57%,100%{opacity:0}40%{opacity:1}'))))
    over+=flash(326,377,42,-1.6)
  }
  const head=joint(px,py,clip(heads[index],image)+pant+blink(lids[index],[5.2,6.3,5,6.6,5.8,5.5][index])+faceFX,
    [4.7,5.4,1.7,4.4,5.8,3][index],moves[index])
  const breathe=joint(253,440,image+under+head+over+front,[4,5.4,1.7,4.4,5.8,3][index],[
    [0,0,0,0,1],[42,0,-2,0,1.012],[100,0,0,0,1]])
  const reduce=embedded?'@media(prefers-reduced-motion:reduce){[class^="'+prefix+'a"]{animation:none!important;opacity:0}}':''
  const acting=theme==='retro'?joint(254,380,breathe,3.4,[[0,0,0,-1,1.055],[27,4,0,1.45,1.055],[75,-4,0,-1.6,1.055],[100,0,0,-1,1.055]]):breathe
  return '<defs><image id="'+prefix+'source" width="508" height="508" href="'+source+'"/>'+defs+
    '<style>'+rules+reduce+'</style></defs>'+image+at(-2,-2,acting)
}
