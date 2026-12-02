// Project a rippling rectangular grid into the canvas. Depth changes both the
// spacing and the size of the points, so the surface reads as a folded mesh.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll<HTMLCanvasElement>('canvas[data-wave]').forEach(canvas => {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  const lab = canvas.dataset.wave === 'lab';
  const panel = canvas.closest<HTMLElement>('[data-wave-panel]');
  const controls = panel?.querySelectorAll<HTMLInputElement>('input[type=range]');
  const pause = panel?.querySelector<HTMLButtonElement>('[data-pause]');
  const params = { amplitude: 1, frequency: 1, speed: 1 };
  let width = 0, height = 0, phase = 0, frame = 0, last = 0, visible = false;
  let paused = motion.matches;
  let pointerX = -1000, pointerY = -1000, pointerMix = 0;
  let dark = document.documentElement.dataset.theme === 'dark';
  function draw() {
    if (!ctx || !width) return;
    ctx.clearRect(0, 0, width, height);
    const mobile = width < 650;
    const rows = mobile ? 32 : 49;
    const cols = mobile ? 88 : Math.min(213, Math.round(width / 7.8));
    const t = phase;
    ctx.fillStyle = dark ? '#aac9d7' : '#47738b';
    for (let row = 0; row < rows; row++) {
      const v = row / (rows - 1);
      ctx.beginPath();
      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1);
        const x = (u * 1.13 - .06 + .025 * Math.sin(v*4 + u*7 + t*.13)) * width;
        const a = Math.sin(u*9.9*params.frequency + v*3.6 + t*.34);
        const b = Math.sin(u*17.3 - v*2.3 - t*.17);
        const center = lab ? .50 : .64;
        const envelope = lab ? .92 : .55 + .56*u;
        let y = (center + (v-.5)*.35 + envelope*params.amplitude*(a*.18 + b*.045) + (u-.5)*-.12) * height;
        const dist = Math.hypot(x-pointerX, y-pointerY);
        if (pointerMix > 0.01 && dist < 165) y += Math.cos(dist/19 - t*1.7) * 7 * (1-dist/165)**2 * pointerMix;
        const r = (mobile ? .62 : .73) + .37 * v;
        ctx.moveTo(x+r,y);
        ctx.arc(x,y,r,0,Math.PI*2);
      }
      ctx.globalAlpha = (dark ? .72 : .69) * (.52 + .48*Math.sin(Math.PI*v)**.6);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function tick(now: number) {
    if (now - last >= 32) {
      phase += Math.min((now-last)/1000, .06)*params.speed;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (visible && !document.hidden) {
      draw();
      if (!paused) { last = performance.now(); frame = requestAnimationFrame(tick); }
    }
  }
  const observer = new ResizeObserver(() => {
    const rect = canvas.getBoundingClientRect();
    width = Math.round(rect.width);
    height = Math.round(rect.height);
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width*ratio);
    canvas.height = Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    schedule();
  });
  observer.observe(canvas);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); }).observe(canvas);
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('themechange', () => { dark = document.documentElement.dataset.theme === 'dark'; if (visible) draw(); });
  const surface = canvas.closest('section') || canvas.parentElement;
  surface?.addEventListener('pointermove', event => {
    if (paused || !(event instanceof PointerEvent) || event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    pointerX = event.clientX-rect.left; pointerY = event.clientY-rect.top; pointerMix = 1;
  });
  surface?.addEventListener('pointerleave', () => pointerMix = 0);
  function pauseLabel() { if (pause) pause.textContent = paused ? 'Play wave' : 'Pause wave'; }
  pause?.addEventListener('click', () => { paused = !paused; pauseLabel(); schedule(); });
  motion.addEventListener('change', e => { paused = e.matches; pauseLabel(); schedule(); });
  pauseLabel();
  function readControls() {
    controls?.forEach(input => {
      const key = input.name as keyof typeof params;
      params[key] = Number(input.value);
      const output = panel?.querySelector<HTMLOutputElement>('output[for="'+input.id+'"]');
      if (output) output.value = Number(input.value).toFixed(1)+'×';
    });
    draw();
  }
  controls?.forEach(input => input.addEventListener('input', readControls));
  panel?.querySelector('[data-reset]')?.addEventListener('click', () => {
    controls?.forEach(input => input.value = input.defaultValue);
    phase = 0; paused = motion.matches; readControls(); pauseLabel(); schedule();
  });
});
