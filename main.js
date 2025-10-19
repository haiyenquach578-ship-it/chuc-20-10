// ====== Utility: fit canvas to its CSS size ======
function fitCanvasToSize(cvs) {
  const w = cvs.clientWidth;
  const h = cvs.clientHeight;
  if (cvs.width !== w) cvs.width = w;
  if (cvs.height !== h) cvs.height = h;
  return { w, h };
}

// ====== Fireworks ======
(function initFireworks() {
  const cvs = document.getElementById("fireworks");
  const ctx = cvs.getContext("2d");
  const parts = [];
  const colors = [
    "#ff71ce",
    "#01cdfe",
    "#05ffa1",
    "#b967ff",
    "#ffd319",
    "#ff6f91",
    "#f9f871",
  ];
  const rand = (a, b) => Math.random() * (b - a) + a;

  function boom(x, y) {
    const col = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 100; i++) {
      const ang = (i / 100) * Math.PI * 2 + rand(-0.05, 0.05);
      const sp = rand(2, 5);
      parts.push({
        x,
        y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        life: 1,
        decay: rand(0.01, 0.02),
        color: col,
        size: rand(1, 3),
      });
    }
  }

  let last = 0;
  function loop(t) {
    const { w, h } = fitCanvasToSize(cvs);

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "lighter";

    if (t - last > 900 + Math.random() * 700) {
      boom(rand(w * 0.1, w * 0.9), rand(h * 0.1, h * 0.6));
      last = t;
    }

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.vy += 0.02;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        parts.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Click to spawn
  cvs.addEventListener("click", (e) => {
    const r = cvs.getBoundingClientRect();
    boom(e.clientX - r.left, e.clientY - r.top);
  });

  // Resize handled in loop via fitCanvasToSize
})();

// ====== Heart Pulse (centered) ======
(function initHeart() {
  const cvs = document.getElementById("heart");
  const ctx = cvs.getContext("2d");

  let frame = 0;

  function heartXY(t, k, cx, cy) {
    const x = 16 * Math.sin(t) ** 3;
    const y = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );
    return [cx + x * k, cy + y * k];
  }

  function loop() {
    const { w, h } = fitCanvasToSize(cvs);
    const cx = w / 2,
      cy = h / 2;

    ctx.clearRect(0, 0, w, h);
    const scale = 1 + 0.08 * Math.sin(frame / 8);
    const dots = 1200;
    ctx.fillStyle = "#ff2121";
    ctx.globalAlpha = 1;

    const k = Math.min(w, h) * 0.06 * scale; // tự co theo màn hình
    for (let i = 0; i < dots; i++) {
      const t = Math.random() * Math.PI * 2;
      const [x, y] = heartXY(t, k, cx, cy);
      ctx.fillRect(x, y, 1.2, 1.2);
    }

    frame++;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
