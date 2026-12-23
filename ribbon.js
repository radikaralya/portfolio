// A continuous contact sheet. Its horizontal projection, depth and lift all
// depend on distance from the optical centre, not on the number of the slide.
function createRibbon(root, works, motion) {
  const stage = root.querySelector('.ribbon')
  const canvas = stage.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const hit = stage.querySelector('.hit')
  const name = root.querySelector('.active-work')
  const count = root.querySelector('.counter span')
  const all = root.querySelector('.all')
  const list = root.querySelector('#gallery')
  const scale = root.querySelector('.scale')
  const n = works.length
  const wrap = i => (i % n + n) % n
  const clamp = t => Math.max(0, Math.min(t, 1))
  const smooth = (lo,hi,x) => {
    const t = clamp((x-lo)/(hi-lo))
    return t*t*(3-2*t)
  }
  const pad = i=>String(i+1).padStart(2,'0')
  let width=0, height=0, pitch=0, dpi=1
  let position=0, target=0, active=0, speed=0, raf=0, last=0
  let drag=null, wake=0, pending=0, preview=null, previewMix=0, hover=false
  const movies = ['px-nerve','symbol','ln-camera','friends-03','shop']
  const images = works.map((work,i)=>{
    const pic = new Image()
    pic.decoding = 'async'
    pic.fetchPriority = i===0 ? 'high' : 'auto'
    pic.onload = schedule
    pic.src = 'media/'+work.cover+'.webp'
    return pic
  })
  list.innerHTML=works.map((work,i)=>
    `<a class="card ${work.id}" href="#${work.id}"><span>${pad(i)}</span><img src="media/${work.cover}.webp" alt=""><h3>${work.title}</h3><span>${work.type}</span><i class="arrow"></i></a>`).join('')
  const keys = works.map((work,i)=>{
    const key=document.createElement('button')
    key.type='button'
    key.setAttribute('aria-label',work.title)
    key.title=work.title
    key.innerHTML='<i></i>'.repeat(11)
    key.addEventListener('click',()=>go(target + wrap(i-target+2)-2))
    scale.append(key)
    return key
  })
  const ticks=Array.from(scale.querySelectorAll('i'))

  function label(i) {
    const work=works[i]
    active=i
    count.textContent=pad(i)
    name.href=hit.href='#'+work.id
    hit.setAttribute('aria-label','Открыть проект '+work.title)
    name.querySelector('h2').textContent=work.title
    name.querySelector('p').textContent=work.type
    keys.forEach((key,k)=>key.setAttribute('aria-pressed',String(i===k)))
    if(!motion.matches && width) {
      name.animate([{opacity:.26,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})
    }
  }

  function go(to,instant=false) {
    stopPreview()
    target=Math.round(to)
    if(instant || motion.matches){position=target;speed=0}
    if(wrap(target)!==active) label(wrap(target))
    schedule()
  }
  root.querySelector('.backward').onclick=()=>go(target-1)
  root.querySelector('.forward').onclick=()=>go(target+1)
  document.addEventListener('keydown',e=>{
    if(root.offsetHeight===0 || !list.hidden || e.metaKey || e.ctrlKey || e.altKey || root.getBoundingClientRect().bottom<innerHeight*.45) return
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      go(target+(e.key==='ArrowRight'?1:-1))
    }
  })
  function setList(open) {
    all.setAttribute('aria-expanded',String(open))
    all.querySelector('span').textContent=open?'Карусель':'Все проекты'
    list.hidden=!open
    root.querySelector('.showcase').hidden=open
    root.classList.toggle('catalogue',open)
    stopPreview()
    if(!open) resize()
    window.scrollTo(0,0)
  }
  all.addEventListener('click',()=>setList(list.hidden))

  // Normalised coordinate along the strip -> screen coordinate.
  function project(t) {
    const u=Math.abs(t), side=Math.sign(t)
    const bend=Math.max(0,u-.33)
    const depth=smooth(.29,.98,u)
    const curl=smooth(.91,1.5,u)
    const x=width*.5+pitch*side*(u-bend*.60+.156*(1-Math.exp(-bend/.26)))
    const y=height*(.5+side*(depth*.093-curl*.13)+speed*.008*depth)
    const zoom=1-depth*.30+curl*.18
    return {x,y,zoom}
  }

  // Draw only the visible span of the artwork. Integer destination columns
  // prevent fine cracks on high-DPI screens, including local file previews.
  function paint(source,offset,half,baseH,alpha=1) {
    const sw=source.naturalWidth||source.width, sh=source.naturalHeight||source.height
    if(!sw || !sh || !alpha) return
    const left=offset-half, right=offset+half
    if(project(left).x>width || project(right).x<0) return
    const samples=Math.ceil(pitch*dpi*half*2/(Math.abs(speed)>.05||drag ? 3 : 1.5))
    const path=new Path2D()
    const shade=ctx.createLinearGradient(0,0,width,0)
    const points=[]
    for(let i=0;i<=72;i++){
      const t=left+i/72*(right-left)
      const p=project(t)
      const top=p.y-p.zoom*baseH*.5
      if(i===0)path.moveTo(p.x,top)
      else path.lineTo(p.x,top)
      points.push([p.x,p.y+p.zoom*baseH*.5])
      shade.addColorStop(clamp(p.x/width),'rgba(6,6,6,'+(.48*smooth(.4,.96,Math.abs(t)))+')')
    }
    for(let i=points.length-1;i>=0;i--) path.lineTo(...points[i])
    path.closePath()
    ctx.save()
    ctx.clip(path)
    ctx.globalAlpha=alpha
    let x0=Math.floor(project(left).x*dpi)
    let u0=0
    // The undistorted centre can be drawn in one pass, keeping type sharp.
    const flatEnd=Math.min(samples,Math.floor((.288-left)*samples/(half*2)))
    for(let j=1;j<=samples;j++){
      if(left+u0*half*2>=-.288 && j<flatEnd)j=flatEnd
      const u1=j/samples
      const p=project(left+u1*half*2)
      const x1=j===samples?Math.ceil(p.x*dpi):Math.round(p.x*dpi)
      if(x1===x0)continue
      if(x0>width*dpi)break
      if(x1>0){
        const h=baseH*p.zoom
        ctx.drawImage(source,u0*sw,0,(u1-u0)*sw,sh,x0/dpi,p.y-h*.5-1,(x1-x0)/dpi,h+2)
      }
      x0=x1
      u0=u1
    }
    ctx.fillStyle=shade
    ctx.fillRect(0,0,width,height)
    ctx.strokeStyle='rgba(240,240,240,.23)'
    ctx.lineWidth=1.5
    ctx.stroke(path)
    ctx.restore()
  }

  const reel=document.createElement('canvas')
  const film=reel.getContext('2d')
  const aspects=works.map(({size:[w,h]})=>w/h)
  function movieFrame(w,h) {
    if(reel.width!==w || reel.height!==h){reel.width=w;reel.height=h}
    const scale=Math.min(w/preview.videoWidth,h/preview.videoHeight)
    const vw=preview.videoWidth*scale, vh=preview.videoHeight*scale
    film.fillStyle='#090909'
    film.fillRect(0,0,w,h)
    film.drawImage(preview,(w-vw)/2,(h-vh)/2,vw,vh)
    return reel
  }

  function render(){
    if(!ctx || !width || !height)return
    ctx.clearRect(0,0,width,height)
    // Keep a continuous baseline and preserve the original aspect of every cover.
    const left=Math.floor(position), fraction=position-left
    const fit=i=>Math.min(height*.94,pitch*.964/aspects[wrap(i)])
    const baseH=fit(left)+(fit(left+1)-fit(left))*smooth(0,1,fraction)
    const half=i=>baseH*aspects[wrap(i)]/(2*pitch)
    const spacing=i=>half(i)+half(i+1)+.036
    let offset=-fraction*spacing(left)-spacing(left-1)-spacing(left-2)
    for(let j=left-2;j<=left+3;j++){
      const k=wrap(j)
      const image=images[k]
      const radius=half(j)
      if(image.naturalWidth){
        if(j!==target || previewMix<1)paint(image,offset,radius,baseH)
        if(j===target && preview?.readyState>=2 && previewMix){
          const h=Math.min(preview.videoHeight,Math.round(baseH*dpi))
          paint(movieFrame(Math.round(h*aspects[k]),h),offset,radius,baseH,previewMix)
        }
      }
      offset+=spacing(j)
    }
    if(images[wrap(Math.round(position))].naturalWidth)stage.classList.add('painted')
    hit.style.width=2*(project(half(target)).x-width/2)+'px'
    hit.style.height=baseH+'px'
    ticks.forEach((tick,k)=>{
      const d=Math.abs((k-5)/11-wrapFloat(position))
      const weight=Math.exp(-(Math.min(d,n-d)**2)/.075)
      tick.style.height=(6+(k%11===5?8:0)+19*weight)+'px'
      tick.style.opacity=.43+.57*weight
    })
  }
  function wrapFloat(v){return ((v+.5)%n+n)%n-.5}
  function schedule(){if(!raf)raf=requestAnimationFrame(frame)}
  function frame(now){
    raf=0
    if(!stage.clientWidth || document.hidden)return
    const dt=Math.max(.001,Math.min(.035,(now-last)/1000))
    last=now
    if(!drag) {
      const delta=position-target
      const decay=Math.exp(-10*dt)
      const v=speed+10*delta
      position=target+(delta+v*dt)*decay
      speed=(speed-10*v*dt)*decay
      if(Math.abs(position-target)<.0008 && Math.abs(speed)<.016){position=target;speed=0}
    }
    if(preview?.readyState>=2)previewMix=Math.min(1,previewMix+dt*4)
    render()
    if(!drag && position!==target)schedule()
    else if(preview && !preview.paused && (previewMix<1 || !preview.requestVideoFrameCallback))schedule()
  }

  function resize(){
    width=stage.clientWidth
    height=stage.clientHeight
    if(!width || !height || !ctx)return
    dpi=Math.min(devicePixelRatio||1,2,3200/width)
    canvas.width=Math.round(width*dpi)
    canvas.height=Math.round(height*dpi)
    ctx.setTransform(dpi,0,0,dpi,0,0)
    ctx.imageSmoothingQuality='medium'
    pitch=Math.min(width*(width<680 ? .91 : width<920 ? .79 : .648),height*1.98)
    root.style.setProperty('--span',2*(project(.482).x-width/2)+'px')
    schedule()
  }
  new ResizeObserver(resize).observe(stage)
  function stopPreview(){
    clearTimeout(wake)
    hover=false
    if(preview){
      preview.pause()
      preview.removeAttribute('src')
      preview.load()
      preview=null
      previewMix=0
      schedule()
    }
  }
  function startPreview(){
    if(motion.matches || !hover || drag || position!==target || preview || navigator.connection?.saveData)return
    const movie=document.createElement('video')
    preview=movie
    movie.muted=true
    movie.loop=true
    movie.playsInline=true
    movie.src='media/'+movies[active]+'.mp4'
    // Once the fade completes, repaint only when a new video frame is available.
    function onVideoFrame(){
      if(preview!==movie)return
      schedule()
      movie.requestVideoFrameCallback(onVideoFrame)
    }
    movie.requestVideoFrameCallback?.(onVideoFrame)
    movie.play().then(schedule).catch(()=>{if(preview===movie)stopPreview()})
  }
  hit.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||hover||drag||position!==target)return
    hover=true
    wake=setTimeout(startPreview,520)
  })
  hit.addEventListener('pointerleave',stopPreview)
  document.addEventListener('visibilitychange',()=>document.hidden?stopPreview():schedule())
  motion.addEventListener('change',()=>go(target,true))

  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary || drag)return
    stopPreview()
    speed=0
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:position,pitch,time:e.timeStamp,moved:false}
    stage.setPointerCapture(e.pointerId)
  })
  stage.addEventListener('pointermove',e=>{
    if(!drag || drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x
    if(!drag.moved && Math.abs(dx)<6)return
    drag.moved=true
    stage.classList.add('pulling')
    if(!motion.matches)position=drag.from-dx/drag.pitch
    schedule()
  })
  function release(e){
    if(!drag || e.pointerId!==drag.id)return
    const d=drag
    drag=null
    stage.classList.remove('pulling')
    if(e.type==='pointercancel'){go(target);return}
    const dx=e.clientX-d.x
    if(d.moved || Math.abs(dx)>6){
      const step=Math.abs(dx)>Math.min(70,pitch*.19)||Math.abs(dx)/(e.timeStamp-d.time)>.4
      go(step?Math.round(d.from)-Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx)/pitch)):Math.round(d.from))
    }else if(Math.abs(e.clientY-d.y)<10){
      const box=hit.getBoundingClientRect()
      if(d.x<box.left)go(target-1)
      else if(d.x>box.right)go(target+1)
      else if(d.y>box.top && d.y<box.bottom)name.click()
    }
  }
  stage.addEventListener('pointerup',release)
  stage.addEventListener('pointercancel',release)
  hit.addEventListener('click',e=>{if(e.detail)e.preventDefault()})
  let lastWheel=0, lastStep=-Infinity
  stage.addEventListener('wheel',e=>{
    if(e.ctrlKey || e.metaKey || e.shiftKey || drag)return
    const horiz=Math.abs(e.deltaX)>Math.abs(e.deltaY)
    const delta=(horiz?e.deltaX:e.deltaY)*(e.deltaMode===1?20:1)
    if(!delta)return
    const gap=e.timeStamp-lastWheel
    lastWheel=e.timeStamp
    if(!horiz && (scrollY>10 || (wrap(target)===n-1 && delta>0 && (gap>150 || e.timeStamp-lastStep>600))))return
    if(!e.cancelable)return
    e.preventDefault()
    if(gap>145)pending=0
    if(e.timeStamp-lastStep<420 || (gap<100 && e.timeStamp-lastStep<750))return
    pending+=delta
    if(Math.abs(pending)>=22){
      go(target+Math.sign(pending))
      lastStep=e.timeStamp
      pending=0
    }
  },{passive:false})
  label(0)
  resize()
  return {
    leave(){stopPreview()},
    show(id){
      if(id)go(works.findIndex(p=>p.id===id),true)
      resize()
      if(id)(list.hidden?name:list.querySelector('.'+id)).focus({preventScroll:true})
    }
  }
}
