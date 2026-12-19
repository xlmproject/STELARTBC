(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const copyButton = document.getElementById('copy-issuer');
  const issuer = document.getElementById('issuer-address');
  if (copyButton && issuer) {
    copyButton.addEventListener('click', async () => {
      const original = 'COPY';
      try {
        await navigator.clipboard.writeText(issuer.textContent.trim());
        copyButton.textContent = 'COPIED';
      } catch (error) {
        copyButton.textContent = 'SELECT ADDRESS';
        const range = document.createRange();
        range.selectNodeContents(issuer);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      window.setTimeout(() => { copyButton.textContent = original; }, 1800);
    });
  }

  const canvas = document.getElementById('starfield');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  let width = 0;
  let height = 0;
  let stars = [];
  let animationFrame = 0;
  const pointer = { x: -1000, y: -1000 };
  const countForWidth = () => Math.min(115, Math.max(45, Math.floor(window.innerWidth / 12)));

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: countForWidth() }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.35 + .25,
      speed: Math.random() * .22 + .035,
      phase: Math.random() * Math.PI * 2,
      drift: (Math.random() - .5) * .12
    }));
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      star.y -= star.speed;
      star.x += star.drift;
      if (star.y < -3) { star.y = height + 3; star.x = Math.random() * width; }
      if (star.x < -3) star.x = width + 3;
      if (star.x > width + 3) star.x = -3;
      const twinkle = .28 + (Math.sin(time * .0007 + star.phase) + 1) * .22;
      const dx = star.x - pointer.x;
      const dy = star.y - pointer.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const glow = distance < 125 ? (1 - distance / 125) * .35 : 0;
      ctx.beginPath();
      ctx.fillStyle = `rgba(127, 205, 255, ${Math.min(.95, twinkle + glow)})`;
      ctx.arc(star.x, star.y, star.radius + glow * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    animationFrame = window.requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  window.addEventListener('pointerleave', () => { pointer.x = -1000; pointer.y = -1000; }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.cancelAnimationFrame(animationFrame);
    else animationFrame = window.requestAnimationFrame(draw);
  });
  resize();
  animationFrame = window.requestAnimationFrame(draw);
})();
