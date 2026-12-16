const PASTEL_PALETTE = [
  '#EBB6C6', // dusty blush
  '#F5D2DC', // soft rose cream
  '#C9B7E3', // lavender mist
  '#E7DDF5', // pale wisteria
  '#E8C698', // champagne gold
  '#F8E8D2', // warm buttercream
  '#FFFBF7', // ivory petal
  '#D4869E', // mulberry rose
];

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function drawFourPointStar(ctx, size) {
  const inner = size * 0.28;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? size : inner;
    const angle = (i * Math.PI) / 4;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

/**
 * Lightweight pastel confetti & sparkle engine rendered onto a single canvas.
 */
export function createConfettiEngine(canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;
  let lastTime = 0;
  let width = 0;
  let height = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const spawn = ({
    x = width * 0.5,
    y = height * 0.45,
    count = 60,
    spread = Math.PI * 0.72,
    angle = -Math.PI / 2,
    minSpeed = 210,
    maxSpeed = 620,
    gravity = 520,
    colors = PASTEL_PALETTE,
    scale = 1,
    lifeMin = 1.9,
    lifeMax = 3.4,
    starChance = 0.22,
    circleChance = 0.24,
  }) => {
    if (prefersReducedMotion()) return;

    for (let i = 0; i < count; i += 1) {
      const dir = angle + (Math.random() - 0.5) * spread;
      const speed = minSpeed + Math.random() * (maxSpeed - minSpeed);
      const roll = Math.random();
      const shape =
        roll < starChance ? 'star' : roll < starChance + circleChance ? 'circle' : 'ribbon';

      particles.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(dir) * speed,
        vy: Math.sin(dir) * speed,
        gravity: gravity * (0.78 + Math.random() * 0.42),
        drag: 0.985 - Math.random() * 0.012,
        w: (shape === 'ribbon' ? 8 + Math.random() * 5 : 4.5 + Math.random() * 4.5) * scale,
        h: (shape === 'ribbon' ? 4 + Math.random() * 2.5 : 4.5 + Math.random() * 4.5) * scale,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 6.5,
        tilt: Math.random() * Math.PI * 2,
        vtilt: 3.2 + Math.random() * 4.8,
        swaySeed: Math.random() * Math.PI * 2,
        age: 0,
        life: lifeMin + Math.random() * (lifeMax - lifeMin),
      });
    }

    if (rafId === null) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const tick = (now) => {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life || p.y > height + 60) {
        particles.splice(i, 1);
        continue;
      }

      const damping = Math.pow(p.drag, dt * 60);
      p.vx *= damping;
      p.vy *= damping;
      p.vy += p.gravity * dt;
      p.vx += Math.sin(p.age * 3.4 + p.swaySeed) * 32 * dt;

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.vr * dt;
      p.tilt += p.vtilt * dt;

      const fadeProgress = p.age / p.life;
      const alpha = fadeProgress < 0.72 ? 1 : Math.max(0, 1 - (fadeProgress - 0.72) / 0.28);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = alpha * 0.92;
      ctx.fillStyle = p.color;

      if (p.shape === 'ribbon') {
        const flip = Math.cos(p.tilt);
        ctx.scale(1, Math.max(0.18, Math.abs(flip)));
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.44, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawFourPointStar(ctx, p.w * 0.85);
      }

      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, width, height);
      rafId = null;
    }
  };

  return {
    burstEnvelope(originX, originY) {
      const cx = originX ?? width * 0.5;
      const cy = originY ?? height * 0.52;
      spawn({
        x: cx,
        y: cy,
        count: 72,
        spread: Math.PI * 0.95,
        angle: -Math.PI / 2,
        minSpeed: 230,
        maxSpeed: 640,
        gravity: 460,
        lifeMin: 2.1,
        lifeMax: 3.6,
        starChance: 0.28,
      });
      setTimeout(() => {
        spawn({
          x: cx - Math.min(180, width * 0.18),
          y: cy - 20,
          count: 26,
          spread: Math.PI * 0.65,
          angle: -Math.PI * 0.45,
          minSpeed: 180,
          maxSpeed: 460,
          gravity: 420,
          scale: 0.9,
        });
        spawn({
          x: cx + Math.min(180, width * 0.18),
          y: cy - 20,
          count: 26,
          spread: Math.PI * 0.65,
          angle: -Math.PI * 0.55,
          minSpeed: 180,
          maxSpeed: 460,
          gravity: 420,
          scale: 0.9,
        });
      }, 170);
    },

    burstFlower(originX, originY, tintColors) {
      spawn({
        x: originX,
        y: originY,
        count: 16,
        spread: Math.PI * 1.15,
        angle: -Math.PI / 2,
        minSpeed: 85,
        maxSpeed: 220,
        gravity: 190,
        colors: tintColors || PASTEL_PALETTE,
        scale: 0.72,
        lifeMin: 1.1,
        lifeMax: 1.9,
        starChance: 0.45,
        circleChance: 0.35,
      });
    },

    burstFinale() {
      const cx = width * 0.5;
      const cy = height * 0.46;
      spawn({
        x: cx,
        y: cy,
        count: 85,
        spread: Math.PI * 1.05,
        angle: -Math.PI / 2,
        minSpeed: 240,
        maxSpeed: 680,
        gravity: 420,
        lifeMin: 2.5,
        lifeMax: 4.1,
        starChance: 0.32,
      });
      setTimeout(() => {
        spawn({
          x: width * 0.18,
          y: height * 0.68,
          count: 42,
          spread: Math.PI * 0.58,
          angle: -Math.PI * 0.36,
          minSpeed: 320,
          maxSpeed: 710,
          gravity: 410,
          lifeMin: 2.4,
          lifeMax: 3.9,
        });
        spawn({
          x: width * 0.82,
          y: height * 0.68,
          count: 42,
          spread: Math.PI * 0.58,
          angle: -Math.PI * 0.64,
          minSpeed: 320,
          maxSpeed: 710,
          gravity: 410,
          lifeMin: 2.4,
          lifeMax: 3.9,
        });
      }, 240);
      setTimeout(() => {
        spawn({
          x: width * 0.5,
          y: height * 0.24,
          count: 48,
          spread: Math.PI * 1.8,
          angle: Math.PI / 2,
          minSpeed: 60,
          maxSpeed: 260,
          gravity: 240,
          scale: 0.88,
          lifeMin: 2.6,
          lifeMax: 4.2,
          starChance: 0.48,
        });
      }, 540);
    },

    destroy() {
      window.removeEventListener('resize', resize);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      particles = [];
      ctx.clearRect(0, 0, width, height);
    },
  };
}
