// The visible part of the lab ends at the desk. Arm coordinates use half the artwork resolution.
const Gesture=(()=>{
  const canvas=document.getElementById('gesture')
  const ctx=canvas.getContext('2d')
  const palm=new Image()
  palm.src=getComputedStyle(canvas).getPropertyValue('--hand').trim().slice(4,-1).replace(/^["']|["']$/g,'')
  const ready=palm.decode().catch(()=>{})
  const less=matchMedia('(prefers-reduced-motion: reduce)')
  let t=0,last=0,raf=0,active=false,sleep=true,token=null
  const clamp=x=>Math.min(1,Math.max(0,x))
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
  const mix=(a,b,f)=>a+(b-a)*f
  // A cuff tracks the wrist. The two sleeves pivot independently about the elbow.
  function sleeve(a,b,r,w){
    const len=Math.hypot(b.x-a.x,b.y-a.y)
    ctx.save()
    ctx.translate(a.x,a.y)
    ctx.rotate(Math.atan2(b.y-a.y,b.x-a.x))
    let g=ctx.createLinearGradient(0,-r,0,r)
    ;[[0,'#1ad3e6'],[.055,'#075a7a'],[.16,'#111424'],[.42,'#251b21'],[.68,'#402727'],[.95,'#1c131d'],[1,'#0e0d16']].forEach(([f,c])=>g.addColorStop(f,c))
    ctx.fillStyle=g
    ctx.beginPath()
    ctx.moveTo(0,-r)
    ctx.quadraticCurveTo(len*.28,-r*1.1,len*.68,-w*1.16)
    ctx.lineTo(len*.77,-w*1.24)
    ctx.lineTo(len,-w)
    ctx.arc(len,0,w,-Math.PI/2,Math.PI/2)
    ctx.lineTo(len*.72,w*1.28)
    ctx.lineTo(len*.65,w*1.14)
    ctx.quadraticCurveTo(len*.3,r*1.25,0,r)
    ctx.arc(0,0,r,Math.PI/2,1.5*Math.PI)
    ctx.fill()
    ctx.lineWidth=1.5
    ctx.strokeStyle='#130e17'
    ctx.stroke()
    for(let i=0;i<5;i++){
      const u=len*(.05+i*.163),d=mix(r,w,u/len)
      ctx.fillStyle=i%2?'#5d38324a':'#0e111c99'
      ctx.beginPath()
      ctx.moveTo(u+(i%2?-6:4),-d*.6)
      ctx.quadraticCurveTo(u+4,0,u+10,d*.99)
      ctx.lineTo(u+4,d*.96)
      ctx.quadraticCurveTo(u+8,d*.5,u,-d*.22)
      ctx.fill()
    }
    ctx.restore()
  }
  function arm(time,mirror){
    const shift=mirror?62:0
    const f=time-shift
    const lift=ease((f-40)/390)*(1-ease((f-1510)/395))
    if(lift<=0)return
    const phase=(f-380)*Math.PI/330+(mirror?Math.PI:0)
    const swing=Math.sin(phase)*ease((f-300)/260)
    const spread=ease((f-170)/370)
    const wrist={x:mix(317,250-(17+7*swing)*spread,lift),y:mix(420,204+10*swing,lift)}
    const elbow={x:mix(280,239+6*swing,lift),y:mix(370,291+7*swing,lift)}
    ctx.save()
    if(mirror){ctx.translate(836,0);ctx.scale(-1,1)}
    sleeve({x:288,y:262},elbow,30,34)
    sleeve(elbow,wrist,34,21)
    ctx.translate(wrist.x,wrist.y)
    ctx.rotate(-.16+.14*Math.sin(phase-.65)*spread+.5*(1-lift))
    const h=132+3*swing, w=h*palm.naturalWidth/palm.naturalHeight
    ctx.drawImage(palm,-w*.44,-h*.91,w,h)
    ctx.restore()
  }
  function draw(){
    ctx.clearRect(0,0,836,276)
    if(!palm.naturalWidth)return
    arm(t,false);arm(t,true)
  }
  function frame(now){
    raf=0
    if(!active||sleep)return
    t+=last?Math.min(80,now-last):0
    last=now
    draw()
    if(t<1980)raf=requestAnimationFrame(frame)
    else active=false
  }
  function pause(stopped){
    sleep=stopped
    if(sleep){cancelAnimationFrame(raf);raf=0;last=0}
    else if(active&&!raf)raf=requestAnimationFrame(frame)
  }
  function update(s){
    if(s.level!==1||s.phase!=='reveal'){
      token=null;active=false;cancelAnimationFrame(raf);raf=0
      ctx.clearRect(0,0,836,276)
      return
    }
    if(token===s.last)return
    token=s.last
    t=last=0
    if(less.matches){t=750;ready.then(()=>{if(token===s.last)draw()});return}
    active=true
    pause(sleep)
  }
  return {ready,pause,update}
})()
