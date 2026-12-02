const canvas = document.querySelector<HTMLCanvasElement>('.hero-dots');
if (canvas) mountDots(canvas);

function mountDots(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  const hero = canvas.closest<HTMLElement>('.opening');
  if (!context || !hero) return;
  const ctx = context;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const print = hero.querySelector<HTMLElement>('.portrait-print');
  let width = 0, height = 0, step = 16, frame = 0, time = 0, last = 0;
  let visible = false, active = false, influence = 0;
  let targetX = 0, targetY = 0, x = 0, y = 0;
  let points: {x:number; y:number; radius:number}[] = [];
  let ink = '';

  function colors() {
    ink = document.documentElement.dataset.theme === 'dark' ? 'rgba(171,197,213,.28)' : 'rgba(49,83,108,.38)';
  }
  function size() {
    width = canvas.clientWidth; height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(width*scale); canvas.height = Math.round(height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    step = width < 650 ? 18 : Math.max(15, Math.ceil(Math.sqrt(width*height/3300)));
    points = [];
    for (let py = step/2; py < height; py += step) {
      for (let px = step/2; px < width; px += step) {
        points.push({x:px, y:py, radius:.74+.16*Math.sin(px*.028+py*.014)});
      }
    }
    draw();
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle = ink;
    ctx.beginPath();
    // A narrow diagonal crest crosses the grid for part of each twelve-second cycle.
    const crest = ((time % 12) / 5.5) * (width + 390) - 210;
    for (const point of points) {
      const offset = point.x + point.y*.23 - crest;
      const envelope = Math.max(0,1-Math.abs(offset)/110);
      let lift = envelope*envelope*Math.cos(offset*.044)*4.1;
      const dx = point.x-x, dy = point.y-y;
      let drift = 0;
      if (influence > .015 && Math.abs(dx)<142 && Math.abs(dy)<142) {
        const distance = Math.hypot(dx,dy);
        const weight = Math.max(0,1-distance/142);
        const ripple = influence*weight*weight*Math.sin(distance*.076-time*4.2)*5.8;
        drift = ripple*dx/(distance+1); lift += ripple*dy/(distance+1);
      }
      const px = point.x+drift, py = point.y+lift;
      ctx.moveTo(px+point.radius,py);
      ctx.arc(px,py,point.radius,0,Math.PI*2);
    }
    ctx.fill();
  }
  function tick(now: number) {
    const delta = Math.min((now-last)/1000,.05); last = now;
    time += delta;
    const ease = 1-Math.exp(-delta*12);
    x += (targetX-x)*ease; y += (targetY-y)*ease;
    influence += ((active?1:0)-influence)*ease;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function schedule() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) {
      draw();
      if (!reduced.matches) { last=performance.now(); frame=requestAnimationFrame(tick); }
    }
  }
  function resetPointer() {
    active = false;
    print?.style.removeProperty('--photo-x'); print?.style.removeProperty('--photo-y');
  }
  hero.addEventListener('pointermove', event => {
    if (!fine.matches || reduced.matches || event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    targetX = event.clientX-rect.left; targetY = event.clientY-rect.top;
    if (!active) { x=targetX; y=targetY; }
    active=true;
    print?.style.setProperty('--photo-x', ((targetX/width-.5)*3.6).toFixed(2)+'deg');
    print?.style.setProperty('--photo-y', (-(targetY/height-.5)*2.6).toFixed(2)+'deg');
  });
  hero.addEventListener('pointerleave',resetPointer);
  colors(); size();
  hero.classList.add('canvas-ready');
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; schedule(); }).observe(hero);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{resetPointer(); influence=0; schedule();});
  document.addEventListener('themechange',()=>{colors(); if(visible) draw();});
}
