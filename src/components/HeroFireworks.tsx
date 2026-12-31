import React, { useEffect, useRef } from "react";

interface DesignBurst {
  x: number;
  y: number;
  hue: number;
  rays: number;
  size: number;
  phase: number;
  drift: number;
}

const ANCHOR_BURSTS: Omit<DesignBurst, "x" | "y">[] = [
  { hue: 46, rays: 56, size: 0.22, phase: 0.2, drift: 0.35 },
  { hue: 292, rays: 50, size: 0.17, phase: 1.4, drift: -0.25 },
  { hue: 42, rays: 58, size: 0.23, phase: 2.1, drift: 0.2 },
  { hue: 318, rays: 52, size: 0.18, phase: 3.3, drift: -0.3 },
  { hue: 38, rays: 46, size: 0.15, phase: 4.6, drift: 0.15 },
  { hue: 280, rays: 42, size: 0.14, phase: 5.2, drift: -0.2 },
  { hue: 50, rays: 48, size: 0.16, phase: 1.9, drift: 0.28 },
];

const ANCHOR_POSITIONS: [number, number][] = [
  [0.08, 0.48],
  [0.16, 0.18],
  [0.32, 0.1],
  [0.68, 0.11],
  [0.84, 0.2],
  [0.92, 0.45],
  [0.5, 0.06],
];

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  hue: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  hue: number;
}

function drawDesignBurst(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  baseRadius: number,
  burst: DesignBurst,
  time: number
) {
  const breathe = 0.86 + Math.sin(time * 0.002 + burst.phase) * 0.14;
  const radius = baseRadius * burst.size * breathe;
  const spin = time * 0.0004 * burst.drift;

  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 1.2);
  glow.addColorStop(0, `hsla(${burst.hue}, 100%, 96%, 0.75)`);
  glow.addColorStop(0.15, `hsla(${burst.hue}, 100%, 72%, 0.42)`);
  glow.addColorStop(0.5, `hsla(${burst.hue}, 95%, 55%, 0.12)`);
  glow.addColorStop(1, "hsla(0, 0%, 0%, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, radius * 1.2, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < burst.rays; i++) {
    const angle = (Math.PI * 2 * i) / burst.rays + spin;
    const wobble = 0.7 + Math.sin(time * 0.0045 + i * 0.65 + burst.phase) * 0.3;
    const len = radius * wobble * (0.58 + (i % 4) * 0.07);
    const alpha = 0.38 + Math.sin(time * 0.006 + i) * 0.18;

    ctx.strokeStyle = `hsla(${burst.hue}, 100%, 80%, ${alpha})`;
    ctx.lineWidth = 1.25;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();

    const tipX = x + Math.cos(angle) * len;
    const tipY = y + Math.sin(angle) * len;
    ctx.fillStyle = `hsla(${burst.hue}, 100%, 92%, ${alpha})`;
    ctx.beginPath();
    ctx.arc(tipX, tipY, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = `hsla(${burst.hue}, 100%, 98%, 1)`;
  ctx.beginPath();
  ctx.arc(x, y, 3, 0, Math.PI * 2);
  ctx.fill();
}

function explode(x: number, y: number, hue: number, sparks: Spark[]) {
  const n = 55 + Math.floor(Math.random() * 35);
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 * i) / n + Math.random() * 0.25;
    const speed = 1.8 + Math.random() * 3.2;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      maxLife: 0.65 + Math.random() * 0.45,
      hue: hue + (Math.random() - 0.5) * 16,
    });
  }
}

export const HeroFireworks: React.FC<{ className?: string }> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const sparksRef = useRef<Spark[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let lastLaunch = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    const bursts: DesignBurst[] = ANCHOR_POSITIONS.map((pos, i) => ({
      ...ANCHOR_BURSTS[i % ANCHOR_BURSTS.length],
      x: pos[0],
      y: pos[1],
    }));

    const hues = [46, 318, 280, 42, 12];

    const tick = (time: number) => {
      if (!reducedMotion && time - lastLaunch > 520 + Math.random() * 480) {
        lastLaunch = time;
        const hue = hues[Math.floor(Math.random() * hues.length)];
        rocketsRef.current.push({
          x: w * (0.1 + Math.random() * 0.8),
          y: h + 2,
          vy: -(5 + Math.random() * 2.5),
          targetY: h * (0.08 + Math.random() * 0.35),
          hue,
        });
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const base = Math.min(w, h);
      for (const b of bursts) {
        drawDesignBurst(ctx, b.x * w, b.y * h, base, b, time);
      }

      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.y += r.vy;
        r.vy += 0.05;
        ctx.fillStyle = `hsla(${r.hue}, 100%, 90%, 0.95)`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `hsla(${r.hue}, 100%, 75%, 0.5)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 10);
        ctx.stroke();

        if (r.vy >= -0.5 || r.y <= r.targetY) {
          explode(r.x, r.y, r.hue, sparksRef.current);
          rocketsRef.current.splice(i, 1);
        }
      }

      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.vx *= 0.98;
        p.life -= 0.014 / p.maxLife;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const a = p.life * 0.85;
        ctx.strokeStyle = `hsla(${p.hue}, 100%, 78%, ${a * 0.7})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 2.5, p.y - p.vy * 2.5);
        ctx.stroke();
        ctx.fillStyle = `hsla(${p.hue}, 100%, 85%, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3 * p.life, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < 28; i++) {
        const tw = 0.4 + Math.sin(time * 0.003 + i * 1.7) * 0.4;
        ctx.fillStyle = `hsla(48, 100%, 92%, ${tw * 0.45})`;
        ctx.beginPath();
        ctx.arc(((i * 89) % 1000) / 1000 * w, ((i * 47) % 800) / 1000 * h * 0.65, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameRef.current);
      ro.disconnect();
      sparksRef.current = [];
      rocketsRef.current = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`ny-design-fireworks pointer-events-none absolute inset-0 z-[1] ${className}`}
      aria-hidden
    />
  );
};