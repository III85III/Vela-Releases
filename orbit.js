const $=s=>document.querySelector(s), canvas=$('canvas'), c=canvas.getContext('2d')
let seed=725
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const stars=Array.from({length:470},()=>[rand(),rand(),rand(),rand()*6])
const dust=Array.from({length:1850},()=>[rand()*6.28,1.24+rand()*.65,rand()])
const rings=Array.from({length:270},(_,i)=>[1.23+i*.0022,rand()])
// Shade a textured globe once, then composite it between the two ring halves.
const globe=document.createElement('canvas'),g=globe.getContext('2d')
const size=960
globe.width=globe.height=size
const pixels=g.createImageData(size,size)
const palette=[[9,9,24],[25,19,44],[75,35,63],[156,58,66],[233,93,64],[255,158,99],[255,223,174],[255,248,214]]
for(let j=0;j<size;j++)for(let i=0;i<size;i++){
 const x=i*2/size-1,y=j*2/size-1,z=Math.sqrt(1-x*x-y*y)
 if(!z)continue
 const u=y+.18*z+.012*Math.sin(13*x+5*y)+.005*Math.sin(25*x-20*y)
 const clouds=.035*Math.sin(u*39)+.016*Math.sin(u*150+x)+.008*Math.sin(u*360)
 const light=-.42*x-.86*y-.41*z
 const t=Math.max(0,Math.min(6.999,1.03+light*4.8+clouds*7+Math.pow(1-z,3)*2.1+(rand()-.5)*.24))
 const k=Math.floor(t),p=(j*size+i)*4
 for(let a=0;a<3;a++)pixels.data[p+a]=palette[k][a]+(palette[k+1][a]-palette[k][a])*(t-k)
 pixels.data[p+3]=255
}
g.putImageData(pixels,0,0)
let w,h,mobile,r,time=0,last=0,tilt=0,dx=0,dy=0,tx=0,ty=0,drag=null,visible=true
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches,fa=false
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;mobile=w<=850;r=w*(mobile?.265:.158)
 const d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0);draw()
}
// Cache thin bands at high resolution. Only the dust moves independently.
const band=document.createElement('canvas'),ink=band.getContext('2d')
band.width=band.height=2048
ink.translate(1024,1024)
for(const [a,b] of rings){
 if(a>1.55&&a<1.59||a>1.71&&a<1.72)continue
 ink.beginPath();ink.arc(0,0,a*512,0,Math.PI*2)
 ink.strokeStyle='rgba(255,199,157,'+((a<1.35?.12:a<1.55?.6:.32)*b)+')'
 ink.lineWidth=2;ink.stroke()
}
function orbit(front,stretch){
 c.drawImage(band,0,front?1024:0,2048,1024,-2*r,front?0:-2*r*stretch,4*r,2*r*stretch)
 for(const [a,b,f] of dust){
  const angle=a+time*.09/(b*b)
  if(Math.sin(angle)>0!==front)continue
  c.fillStyle='rgba(255,234,201,'+(.3+.7*f)+')'
  c.fillRect(Math.cos(angle)*r*b,Math.sin(angle)*r*b*stretch,1.6*f+.35,1.4*f+.35)
 }
}
function draw(){
 c.clearRect(0,0,w,h)
 for(const [x,y,f,a] of stars){
  c.fillStyle='rgba(255,241,222,'+(.42+.27*Math.sin(time+a))+')'
  const X=x*w+dx*f*9,Y=y*h+dy*f*8
  c.fillRect(X,Y,f*1.7,f*1.7)
  if(f>.987){c.fillRect(X-4,Y,9,1);c.fillRect(X,Y-4,1,9)}
 }
 c.save();c.translate(w*(mobile?.5:.738)+dx*9,(mobile?h-w*.42-74:h*.511)+dy*9+Math.sin(time*.6)*5)
 c.rotate(-.43+tilt+dx*.055+.035*Math.sin(time*.4))
 const stretch=.27+dy*.08+.038*Math.cos(time*.47)
 const glow=c.createRadialGradient(0,-r*.44,0,0,-r*.44,r*1.72)
 glow.addColorStop(0,'#ffb765');glow.addColorStop(.38,'#ff8048ad');glow.addColorStop(1,'#fb514000')
 c.fillStyle=glow;c.fillRect(-2*r,-2.2*r,4*r,4*r)
 for(const n of [2.03,2.38]){
  c.beginPath();c.ellipse(0,0,n*r,n*r*.46,0,0,Math.PI*2);c.strokeStyle='#ffddb44a';c.lineWidth=.8;c.stroke()
  const a=time*.105+n*12
  c.beginPath();c.arc(Math.cos(a)*n*r,Math.sin(a)*n*r*.46,n===2.03?3:5,0,7);c.fillStyle='#ffdfbb';c.fill()
 }
 orbit(false,stretch)
 c.drawImage(globe,-r,-r,2*r,2*r)
 orbit(true,stretch)
 c.restore()
}
let frame
function loop(now){
 if(paused||!visible)return
 if(now-last>=14){
 const dt=Math.min(.04,(now-last)/1000)
 time+=dt;last=now
 const follow=1-Math.exp(-dt*5)
 dx+=(tx-dx)*follow;dy+=(ty-dy)*follow;draw()
 }
 frame=requestAnimationFrame(loop)
}
function update(){
 cancelAnimationFrame(frame)
 document.body.classList.toggle('still',paused)
 $('#pause').textContent=paused?'▶':'Ⅱ'
 $('#pause').setAttribute('aria-label',fa?(paused?'پخش':'توقف'):(paused?'Play animation':'Pause animation'))
 if(!paused&&visible)frame=requestAnimationFrame(loop)
}
canvas.onpointerdown=e=>{drag=[e.clientX,tilt,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(e.pointerType==='touch'){
  if(!drag)return
  const x=Math.abs(e.clientX-drag[0]),y=Math.abs(e.clientY-drag[2])
  if(y>x||x<8)return
 }
 const dir=fa?-1:1
 const bounds=canvas.getBoundingClientRect()
 tx=dir*(2*(e.clientX-bounds.left)/bounds.width-1);ty=2*(e.clientY-bounds.top)/bounds.height-1
 if(drag){tilt=Math.max(-.55,Math.min(.76,drag[1]+dir*(e.clientX-drag[0])/(1.65*r)));if(paused)draw()}
}
canvas.onlostpointercapture=()=>{drag=null;tx=ty=0}
canvas.onpointerleave=()=>{tx=ty=0}
$('#pause').onclick=()=>{paused=!paused;update()}
reduced.onchange=()=>{paused=reduced.matches;update()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
new ResizeObserver(resize).observe(canvas)
function language(value){
 fa=value
 document.documentElement.lang=fa?'fa':'en'
 document.documentElement.dir=fa?'rtl':'ltr'
 $('#lang').textContent=fa?'◎　EN':'◎　فارسی'
 $('#lang').lang=fa?'en':'fa'
 document.querySelectorAll('[data-fa]').forEach(el=>{
  el.dataset.en??=el.textContent;el.textContent=fa?el.dataset.fa:el.dataset.en
 })
 update()
}
$('#lang').onclick=()=>{language(!fa);try{localStorage.velaSite=fa?'fa':'en'}catch{}}
try{language(localStorage.velaSite==='fa')}catch{language(false)}
document.querySelectorAll('[data-img]').forEach(btn=>btn.onclick=()=>{
 $('#shot').src=btn.dataset.img+'.png'
 document.querySelectorAll('[data-img]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
})
resize()
