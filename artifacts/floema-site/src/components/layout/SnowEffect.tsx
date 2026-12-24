import { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  driftPhase: number;
  driftSpeed: number;
  driftAmp: number;
  opacity: number;
  isStar: boolean;
  rotation: number;
  spin: number;
}

const HEADER_FADE_START = 60;
const HEADER_FADE_END = 112;

function createFlake(width: number, height: number, scatterY: boolean): Snowflake {
  const depth = Math.random(); // 0 = far, 1 = close
  const isStar = depth > 0.78;
  return {
    x: Math.random() * width,
    y: scatterY
      ? HEADER_FADE_START + Math.random() * Math.max(1, height - HEADER_FADE_START)
      : HEADER_FADE_START - Math.random() * 28,
    radius: isStar ? 2.8 + Math.random() * 2.4 : 1.1 + depth * 2.6,
    speedY: 22 + depth * 42,
    speedX: -8 + Math.random() * 16,
    driftPhase: Math.random() * Math.PI * 2,
    driftSpeed: 0.6 + Math.random() * 0.9,
    driftAmp: 12 + Math.random() * 22,
    opacity: 0.35 + depth * 0.5,
    isStar,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.8,
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number,
  opacity: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.shadowColor = `rgba(110, 148, 210, ${opacity * 0.55})`;
  ctx.shadowBlur = 4;
  ctx.lineWidth = Math.max(0.9, r * 0.22);
  ctx.lineCap = "round";

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    // Tiny branch ticks
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(-r * 0.28, -r * 0.78);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.28, -r * 0.78);
    ctx.stroke();
  }
  ctx.restore();
}

export function SnowEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastTime = performance.now();

    const getCount = (w: number) => Math.min(72, Math.max(28, Math.round(w / 22)));
    let flakes: Snowflake[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true),
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.driftPhase += f.driftSpeed * dt;
        f.y += f.speedY * dt;
        f.x += (f.speedX + Math.sin(f.driftPhase) * f.driftAmp) * dt;
        f.rotation += f.spin * dt;

        // Wrap horizontally / recycle from right under the header
        if (f.y > height + 16) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (f.x < -16) f.x = width + 16;
        if (f.x > width + 16) f.x = -16;

        // Smooth fade-in below the header band
        let alpha = f.opacity;
        if (f.y < HEADER_FADE_END) {
          const t = (f.y - HEADER_FADE_START) / (HEADER_FADE_END - HEADER_FADE_START);
          alpha *= Math.max(0, Math.min(1, t));
        }
        if (alpha <= 0.01) continue;

        if (f.isStar) {
          drawCrystal(ctx, f.x, f.y, f.radius, f.rotation, alpha);
        } else {
          ctx.save();
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.shadowColor = `rgba(96, 136, 204, ${alpha * 0.6})`;
          ctx.shadowBlur = 4;
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0px, transparent 58px, rgba(0,0,0,0.45) 84px, #000 118px)",
        maskImage:
          "linear-gradient(to bottom, transparent 0px, transparent 58px, rgba(0,0,0,0.45) 84px, #000 118px)",
      }}
    />
  );
}
