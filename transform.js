// The transition has a 2.6 second local clock. README embeds use the same
// choreography, keyed to one scene boundary in a 72 second loop.
function transformation(from,to,embedded=false) {
  const order=['toon','cyber','retro','divine','thai','heroes']
  const [night,bright,accent]=[
    ['#28316a','#ffeb69','#ff595f'], ['#060c2c','#4bfff1','#f941e8'],
    ['#1a0744','#ff4cc9','#49ffff'], ['#0d2154','#ffdf88','#97dcff'],
    ['#39081d','#ffce59','#11e2b3'], ['#220e39','#fff061','#ff3923']
  ][to]
  const id='nova'+to, white='#fffdf4'
  let defs='',css=''
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const group=(body,attr='')=>'<g '+attr+'>'+body+'</g>'
  const move=(transform,body)=>group(body,'transform="'+transform+'"')
  const path=(d,c,s='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round"/>'
  const circle=(r,c)=>'<circle r="'+r+'" fill="'+c+'"/>'
  const line=(d,c,w)=>path(d,'none',c,w)
  const orbit=(r,w,c,dash)=>'<circle fill="none" stroke="'+c+'" stroke-width="'+w+'" r="'+r+'" stroke-dasharray="'+dash+'"/>'
  const rays=(n,body)=>many(n,i=>move('rotate('+(360*i/n).toFixed(1)+')',body))
  const at=(x,y,body)=>move('translate('+x+' '+y+')',body)
  const url=s=>'url(#'+id+s+')'
  const clip=(key,shape,body)=>{
    defs+='<clipPath id="'+id+key+'">'+shape+'</clipPath>'
    return group(body,'clip-path="'+url(key)+'"')
  }
  // Each key is [time %, transform, opacity]. All layers share one start time.
  function anim(key,keys,body,curve='ease-in-out'){
    const k=id+key, percent=t=>embedded?(t*2.6/72).toFixed(4):t
    if(keys[0][0]>0)keys.unshift([0,...keys[0].slice(1)])
    const last=keys[keys.length-1]
    if(last[0]<100)keys.push([100,...last.slice(1)])
    const frames=keys.map(([t,x,o])=>percent(t)+'%{'+(x?'transform:'+x+';':'')+(o==null?'':'opacity:'+o)+'}').join('')
    const tail=embedded?'100%{opacity:0}':''
    css+='@keyframes '+k+'{'+frames+tail+'}.'+k+'{animation:'+k+' '+(embedded?'72s '+curve+' '+((to||6)*12-1.3)+'s infinite': '2.6s '+curve+' both')+'}'
    return group(body,'class="'+k+'"')
  }
  const scale=x=>'scale('+x+')'
  const tilt=(s,r)=>scale(s)+' rotate('+r+'deg)'
  const pos=(x,y,s=1,r=0)=>'translate('+x+'px,'+y+'px) '+tilt(s,r)
  const sun=path('M0 -45L5 -6L39 0L5 5L0 45L-5 5L-39 0L-5 -6Z',white)
  defs+='<radialGradient id="'+id+'glow"><stop stop-color="#fff"/><stop offset=".24" stop-color="'+bright+'"/><stop offset="1" stop-color="'+accent+'" stop-opacity="0"/></radialGradient>'
  defs+='<radialGradient id="'+id+'sky"><stop stop-color="'+accent+'"/><stop offset=".38" stop-color="'+night+'"/><stop offset="1" stop-color="#030519"/></radialGradient>'
  const motif=(key,s)=>{defs+='<g id="'+id+key+'">'+s+'</g>';return '<use href="#'+id+key+'"/>'}
  const angle=[-6,2,-4,0,1,7][to]
  const burst=motif('ray',path('M-5 -186L-20 -900L12 -900Z',bright))
  let back='',front='',curtain=''
  const fill=path('M-2500 -2500H2500V2500H-2500Z','#030519')+path('M-1200 -570H1200V570H-1200Z',url('sky'))
  if(to===0){
    const puff=motif('puff',path('M-100 26Q-140 -27-65 -33Q-28 -119 29 -60Q109 -74 94 -19Q159 35 54 45H-59Z','#fff3cb',night,6))
    curtain=anim('clouds',[[0,scale(.05)],[29,scale(1.1)],[73,scale(1.1)],[100,scale(.05)]],rays(12,at(0,-309,puff))+rays(7,at(0,-226,puff)))
    back=anim('wheel',[[0,tilt(.4,-90)],[100,tilt(1.7,85)]],rays(17,burst),'linear')
    back+=anim('pop',[[37,scale(.02),0],[51,scale(.55),1],[72,scale(1.36),1],[95,scale(2),0]],path('M-356 0L-181 -48L-302 -184L-116 -130L-126 -296L-20 -177L121 -283L103 -119L350 -183L190 -12L360 114L128 94L140 256L24 142L-173 258L-127 104L-320 173Z',bright,night,9))
    front+=anim('confetti',[[45,tilt(.3,-25),0],[58,tilt(.75,5),1],[100,tilt(2,67),0]],rays(15,at(43,-206,path('M0 0h13v34H0Z',accent))+at(-20,-268,sun)))
  }else if(to===1){
    const trace=motif('trace',line('M-805 0H-422l92 -92h115l44 44h66',bright,3)+at(-421,0,circle(8,white)))
    curtain=anim('traces',[[0,scale(1.8),0],[35,scale(1),1],[73,scale(1),1],[100,scale(2),0]],rays(12,trace))
    back=anim('scope',[[0,tilt(2,-120)],[35,tilt(.9,0)],[70,tilt(1,132)],[100,tilt(2.3,224)]],orbit(211,7,bright,'78 8 2 8')+orbit(236,18,accent,'3 11')+orbit(272,1,white,'250 12')+rays(24,line('M0 -248v12',bright,3)))
    front=anim('scanner',[[22,pos(0,-280),0],[31,pos(0,-205),1],[69,pos(0,205),1],[78,pos(0,285),0]],path('M-570 -25H570V25H-570Z',url('glow'))+line('M-710 0H710',white,3),'linear')
    front+=anim('data',[[37,scale(.8),0],[50,scale(1),.8],[66,scale(1.15),0]],many(18,i=>at((i*83)%410-265,18*i-160,path('M0 0h153v6H0Z',i%2?accent:bright))))
  }else if(to===2){
    const block=motif('pixels',path('M0 0h27v27h-27zM35 35h24v24H35zM-35 70h21v21h-21z',bright)+path('M16 78h32v32H16z',accent))
    curtain=anim('grid',[[0,pos(0,-180)],[100,pos(0,150)]],many(20,j=>line('M-900 '+(j*50-500)+'h1800',accent,1))+many(24,j=>line('M0 -120L'+(j*116-1320)+' 560',bright,2)),'linear')
    back=anim('well',[[0,scale(.23)],[100,scale(2)]],many(9,j=>{let r=145+j*62;return line('M-'+r+' -'+r+'h'+2*r+'v'+2*r+'h-'+2*r+'Z',j%2?accent:bright,6)}))
    front=anim('tiles',[[18,pos(-780,0)],[50,pos(0,0)],[82,pos(780,0)]],many(32,j=>at((j*71)%346-186,(j*137)%510-278,block)),'steps(24)')
  }else if(to===3){
    const feather=motif('quill',path('M33 135Q278 -122 554 -213Q420 15 75 150Z',white,bright,5)+line('M78 128Q260 -34 485 -169','#c98824',3))
    const wing=many(8,i=>move('rotate('+i*9+' 70 120) scale('+(1-i*.052)+')',feather))
    curtain=anim('ascend',[[0,pos(0,350,.7),0],[40,pos(0,45,.8),1],[65,pos(0,0,1.2),1],[100,pos(0,-420,1.7),0]],wing+move('scale(-1 1)',wing))
    back=anim('halo',[[0,tilt(.23,-66)],[50,tilt(1.2,0)],[100,tilt(1.8,50)]],rays(50,burst)+orbit(181,7,bright,'2 5')+orbit(198,3,white,'66 7'))
    front=anim('heaven',[[0,pos(0,-390),0],[48,pos(0,-60),1],[77,pos(0,60),.25],[100,pos(0,300),0]],path('M-90 -590H90L256 470H-256Z',url('glow')))
  }else if(to===4){
    const lotus=motif('petal',path('M0 0Q-151 -122 0 -275Q151 -122 0 0Z','#a8143d',bright,5)+path('M0 -33Q-93 -118 0 -235Q93 -118 0 -33Z','#006759',bright,3)+line('M0 -190V-54',bright,4))
    back=anim('bloom',[[0,tilt(.06,-90)],[46,tilt(.98,0)],[100,tilt(2,66)]],rays(14,lotus))
    curtain=anim('gold',[[0,tilt(.15,150)],[55,tilt(1,0)],[100,tilt(2,-90)]],rays(20,at(0,-305,move('scale(.45)',lotus)))+orbit(282,3,bright,'32 4'))
    front=anim('offering',[[4,pos(0,410),0],[40,pos(0,180),1],[74,pos(0,100),1],[100,pos(0,400),0]],many(13,j=>at(j*80-480,Math.abs(j-6)*-13,move('scale(.6)',sun))))
  }else{
    const bolt=motif('strike',path('M-34 -660L69 -289L8 -302L34 -80L-82 -334L-9 -325Z',white,bright,6))
    back=anim('charge',[[0,tilt(2.7,18)],[44,tilt(.65,0)],[100,tilt(2,-12)]],rays(9,bolt))
    curtain=anim('speed',[[0,tilt(1.6,0)],[50,tilt(.45,20)],[100,tilt(2,30)]],rays(36,burst))
    back+=anim('punch',[[31,scale(.06),0],[50,scale(.73),1],[64,scale(1.4),.85],[83,scale(2.5),0]],rays(12,bolt)+orbit(201,10,white,'102 16'))
  }
  // Fit the two different portraits around the same nose and shoulder line.
  function portrait(i,key){
    const [x,y]=[[292,119],[292,140],[285,193],[296,146],[304,177],[348,150]][i]
    const s=[1.12,1,1.17,1.2,1,1.13][i]
    const href=embedded?'#melon'+i+'source':'assets/melon-'+order[i]+'.webp'
    const picture=embedded?'<use href="'+href+'"/>':'<image href="'+href+'" width="508" height="508"/>'
    const body=clip(key+'body',path('M-183 253L-154 118Q-87 62 2 63Q123 68 184 140L217 255L0 316Z',white),move('translate('+(-x)+' '+(-y)+')',picture))
    const outline=melonHeads[i]
    const head=move('scale('+s+') translate('+(-x)+' '+(-y)+')',
      path(outline,night,bright,10)+clip(key+'face',path(outline,white),move('translate(2 2)',picture))+path(outline,'none',white,3))
    if(key==='old')return body+head
    const suit=anim('suit',[[43,pos(0,225,.52)],[59,pos(0,-5,1.02)],[67,pos(0,0)]],body)
    const helm=anim('helm',[[44,pos(0,-135,.68,angle*3)],[56,pos(0,7,1)],[64,pos(0,0)]],head)
    return suit+helm
  }
  defs+='<linearGradient id="'+id+'edge" x2="0" y2="1"><stop offset=".75" stop-color="white"/><stop offset=".98" stop-color="black"/></linearGradient><mask id="'+id+'soft" maskUnits="userSpaceOnUse" x="-400" y="-300" width="800" height="600"><rect x="-400" y="-300" width="800" height="600" fill="'+url('edge')+'"/></mask>'
  const fade=anim('wash',[[0,'',0],[25,'',.96],[37,'',1],[82,'',1],[100,'',0]],fill)
  const old=anim('before',[[0,pos(-120,56,.4,-16),0],[23,pos(0,13,1,angle),1],[37,pos(0,8,1.08),1],[48,pos(0,0,.8),1],[54,pos(0,0,.68),0]],portrait(from,'old'))
  const next=anim('after',[[0,scale(.6),0],[46,scale(.68),0],[51,scale(.86),1],[63,pos(0,10,1.16,-angle),1],[80,pos(0,16,1.03),1],[100,pos(35,-30,1.5),0]],portrait(to,'new'))
  const energy=anim('energy',[[0,scale(.06),0],[36,scale(.1),0],[50,scale(1),.96],[65,scale(1.4),0],[100,scale(1.4),0]],circle(275,url('glow'))+move('scale(6 1.4)',sun))
  const shock=anim('shock',[[0,scale(.03),0],[43,scale(.1),.1],[57,scale(.95),.95],[90,scale(3.6),0]],orbit(170,6,white,'500 7')+orbit(184,3,bright,'42 7'))
  // Two planes of radial debris travel beyond the viewport on tall phones too.
  if(!embedded){
    const shard=motif('dust',path('M-2 -5L0 -89L3 -6Z',bright)+circle(2.4,white))
    for(let layer=0;layer<2;layer++){
      const streaks=many(52,i=>move('rotate('+(i*137.508+layer*31)+')',at(0,-135-(i*53)%490,move('scale('+(0.28+i%7*.13)+')',shard))))
      back+=anim('warp'+layer,[[0,scale(3),0],[25,scale(1.12),.84],[47,scale(.28),.12],[54,scale(.45),1],[86,scale(3+layer),.6],[100,scale(5),0]],streaks)
    }
  }
  const opening=anim('stage',[[0,'',0],[10,'',1],[85,'',1],[100,'',0]],fade+curtain+back+group(old+next,'mask="'+url('soft')+'"')+front+energy+shock)
  const cover=embedded?'transform="translate(640 220) scale(.85)"':''
  return '<defs>'+defs+'<style>'+css+'.'+id+'stage{opacity:0}@media(prefers-reduced-motion:reduce){.'+id+'stage{display:none}}</style></defs>'+group(opening,cover)
}
