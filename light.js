// A moving field of colour drawn from families of cubic curves.
(() => {
  const canvas = document.querySelector('.hero canvas')
  const ctx = canvas.getContext('2d', {alpha:false})
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame
  let visible = false
  let lastTime = 0
  let pointer = 0
  let offset = 0
  let time = 0

  const stops = [
    [0,11,9,16], [.08,29,14,55], [.2,79,20,167],
    [.33,148,65,255], [.41,204,137,255], [.46,247,194,249],
    [.5,195,146,255], [.56,135,81,255], [.68,88,36,233],
    [.8,56,17,142], [.94,26,12,52], [1,11,9,16]
  ]
  function colorAt(t) {
    const end = stops.findIndex(stop => stop[0] >= t)
    if (end < 1) return 'rgb(11,9,16)'
    const a = stops[end-1], b = stops[end]
    const fraction = (t-a[0])/(b[0]-a[0])
    const values = a.slice(1).map((value,i) => value+(b[i+1]-value)*fraction)
    return 'rgb('+values.join(',')+')'
  }
  const lines = Array.from({length:720}, (_,i) => colorAt(i/720))
  function draw() {
    const w=canvas.width, h=canvas.height
    const sway = Math.sin(time*.49)*.045 + offset*.07
    const drift = Math.cos(time*.36)*.055
    ctx.fillStyle='#0b0910'
    ctx.fillRect(0,0,w,h)
    ctx.lineWidth=h/200
    for (let i=0;i<lines.length;i++) {
      const t=i/lines.length
      const curl=Math.sin(t*Math.PI)
      ctx.strokeStyle=lines[i]
      ctx.beginPath()
      ctx.moveTo(w*(.23+t*.42),1.25*h)
      ctx.bezierCurveTo(
        w*(.45+t*.52+sway),h*(.25+1.22*t),
        w*(.69+t*.04+drift),h*(-.78+1.59*t+sway),
        w*1.15,h*(-.45+1.35*t-.27*curl))
      ctx.stroke()
    }
    const shade=ctx.createLinearGradient(0,0,0,h)
    shade.addColorStop(0,'rgba(11,9,16,.36)')
    shade.addColorStop(.24,'rgba(11,9,16,0)')
    shade.addColorStop(.61,'rgba(11,9,16,0)')
    shade.addColorStop(1,'#0b0910')
    ctx.fillStyle=shade
    ctx.fillRect(0,0,w,h)
  }
  function tick(now) {
    if (now-lastTime >= 38) {
      time+=Math.min(.08,(now-lastTime)/1000)
      lastTime=now
      offset+=(pointer-offset)*.12
      draw()
    }
    frame=requestAnimationFrame(tick)
  }
  function update() {
    cancelAnimationFrame(frame)
    if (!visible) return
    const width=Math.min(1350,canvas.clientWidth*devicePixelRatio)
    canvas.width=width
    canvas.height=width*canvas.clientHeight/canvas.clientWidth
    draw()
    if (!reduced.matches) frame=requestAnimationFrame(tick)
  }
  new IntersectionObserver(([entry]) => {
    visible=entry.isIntersecting
    update()
  }).observe(canvas)
  window.addEventListener('resize',update)
  reduced.addEventListener('change',update)
  const hero = document.querySelector('.hero')
  let settle
  function reset() {
    clearTimeout(settle)
    pointer = 0
    hero.classList.remove('moving')
  }
  hero.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType === 'touch') return
    pointer = event.clientX / innerWidth - .5
    hero.classList.add('moving')
    clearTimeout(settle)
    settle = setTimeout(reset, 480)
  })
  hero.addEventListener('pointerleave', reset)
  window.addEventListener('blur', reset)
})()
