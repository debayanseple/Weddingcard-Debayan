import { useEffect, useRef } from 'react';
import { imgUrl } from '../data/content';

const PETAL_EVENT = 'gaatchhora:petals';
const FOIL_COLORS = ['#F2C14E', '#E9A800', '#FFD875', '#B3121B', '#FFF1D6'];

export function burstPetals(x, y, count = 24, power = 1) {
  window.dispatchEvent(
    new CustomEvent(PETAL_EVENT, { detail: { x, y, count, power } })
  );
}

export function showerPetals() {
  const w = window.innerWidth;
  for (let i = 0; i < 4; i++) {
    window.setTimeout(() => {
      burstPetals(w * (0.2 + i * 0.2), -20, 26, 1.3);
    }, i * 180);
  }
}

export function PetalsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.matchMedia('(max-width: 1023px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Offscreen soft glow sprite fallback
    const glow = document.createElement('canvas');
    glow.width = 32;
    glow.height = 32;
    const gctx = glow.getContext('2d');
    if (gctx) {
      const grad = gctx.createRadialGradient(16, 16, 1, 16, 16, 15);
      grad.addColorStop(0, 'rgba(242, 193, 78, 0.9)');
      grad.addColorStop(1, 'rgba(242, 193, 78, 0)');
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 32, 32);
    }

    const sprites = [];
    for (let i = 1; i <= 12; i++) {
      const img = new Image();
      img.src = imgUrl(`petal-${i}`, isMobile);
      img.onload = () => sprites.push(img);
    }

    const rand = (a, b) => a + Math.random() * (b - a);
    const particles = [];

    const spawn = (x, y, burst, power, ambient) => {
      const isFoil = !ambient && Math.random() < 0.25;
      const img = !isFoil && sprites.length > 0
        ? sprites[Math.floor(Math.random() * sprites.length)]
        : null;
      const angle = rand(-Math.PI * 0.9, -Math.PI * 0.1);
      const speed = burst ? rand(2.5, 7.5) * power : rand(0.6, 1.4);

      return {
        x,
        y,
        vx: burst ? Math.cos(angle) * speed : rand(-0.6, 0.6),
        vy: burst ? Math.sin(angle) * speed - 1.2 : rand(0.7, 1.8),
        r: rand(0, Math.PI * 2),
        vr: rand(-0.05, 0.05),
        s: isFoil ? rand(7, 13) : img ? rand(18, 34) : rand(4, 7),
        sway: rand(0, Math.PI * 2),
        life: 0,
        max: ambient ? rand(260, 440) : rand(140, 240),
        ambient,
        img,
        foil: isFoil ? FOIL_COLORS[Math.floor(Math.random() * FOIL_COLORS.length)] : null,
      };
    };

    const onBurst = (e) => {
      if (reduced) return;
      const { x, y, count = 24, power = 1 } = e.detail || {};
      for (let i = 0; i < count; i++) {
        particles.push(spawn(x + rand(-10, 10), y + rand(-10, 10), true, power, false));
      }
    };
    window.addEventListener(PETAL_EVENT, onBurst);

    const onPointerDown = (e) => {
      if (reduced) return;
      if (e.target?.closest?.('button, a, input, textarea, [role="tab"]')) return;
      burstPetals(e.clientX, e.clientY, 12, 0.8);
    };
    window.addEventListener('pointerdown', onPointerDown);

    let raf = 0;
    let last = performance.now();

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || (isMobile && now - last < 30)) return;
      const dt = Math.min(2.5, (now - last) / 16.67);
      last = now;

      ctx.clearRect(0, 0, w, h);

      if (!reduced && !document.hidden) {
        const cap = isMobile ? 5 : sprites.length ? 9 : 16;
        const ambientCount = particles.reduce((acc, p) => acc + (p.ambient ? 1 : 0), 0);
        if (ambientCount < cap && Math.random() < 0.05 * dt) {
          particles.push(spawn(rand(0, w), rand(-40, h * 0.2), false, 1, true));
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.ambient) {
          p.sway += 0.02 * dt;
          p.x += (Math.sin(p.sway) * 0.6 + p.vx * 0.2) * dt;
          p.y += p.vy * dt * (p.img ? 1.2 : 0.35);
        } else {
          p.vy += 0.16 * dt;
          p.vx *= 0.985;
          p.vy = Math.min(p.vy, p.img ? 2.6 : p.foil ? 1.3 : 1.6);
          p.x += (p.vx + Math.sin(p.life * 0.08) * 0.5) * dt;
          p.y += p.vy * dt;
        }
        p.r += p.vr * dt;

        const fadeIn = Math.min(1, p.life / 20);
        const fadeOut = Math.min(1, (p.max - p.life) / 40);
        const alpha = Math.max(0, Math.min(fadeIn, fadeOut));

        if (alpha <= 0 || p.y > h + 60) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);

        if (p.img) {
          ctx.globalAlpha = alpha;
          ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.life * 0.05 + p.sway)));
          const ratio = p.img.height / p.img.width;
          ctx.drawImage(p.img, -p.s / 2, (-p.s * ratio) / 2, p.s, p.s * ratio);
        } else if (p.foil) {
          ctx.globalAlpha = alpha;
          ctx.scale(1, Math.cos(p.life * 0.12 + p.sway));
          ctx.fillStyle = p.foil;
          ctx.fillRect(-p.s / 2, -p.s * 0.32, p.s, p.s * 0.64);
        } else {
          ctx.globalAlpha = alpha * (p.ambient ? 0.55 : 0.95);
          ctx.drawImage(glow, -p.s * 2.2, -p.s * 2.2, p.s * 4.4, p.s * 4.4);
        }
        ctx.restore();
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener(PETAL_EVENT, onBurst);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="petals-canvas" aria-hidden="true" />;
}
