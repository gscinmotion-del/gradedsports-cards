import { useEffect, useRef } from 'react';

export interface ConfettiOrigin {
  id: number;
  x: number;
  y: number;
}

interface CollectorConfettiBurstProps {
  burst: ConfettiOrigin | null;
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  color: string;
  rotation: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  shape: 'rect' | 'circle';
  alpha: number;
}

const GRAFFITI_COLORS = [
  '#ff2e88',
  '#ffbe0b',
  '#00e5ff',
  '#b8ff2c',
  '#ff5c00',
  '#ffffff',
];

const BURST_DURATION_MS = 1850;
const PARTICLE_COUNT = 58;

export function CollectorConfettiBurst({
  burst,
  onComplete,
}: CollectorConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!burst || typeof window === 'undefined') {
      return;
    }

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reducedMotion) {
      const timer = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(timer);
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = Math.max(24, Math.min(width - 24, burst.x));
    const originY = Math.max(40, Math.min(height - 24, burst.y));

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, idx) => {
      // Fan upward & outward in a lively street-art celebration arc
      const spreadAngle =
        -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI * 1.15);
      const speed = 5.5 + Math.random() * 8.5;
      return {
        x: originX + (Math.random() - 0.5) * 44,
        y: originY + (Math.random() - 0.5) * 10,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - 2.2,
        size: 5 + Math.random() * 5.5,
        aspect: 0.45 + Math.random() * 0.45,
        color: GRAFFITI_COLORS[idx % GRAFFITI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.14 + Math.random() * 0.14,
        shape: idx % 5 === 0 ? 'circle' : 'rect',
        alpha: 1,
      };
    });

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / BURST_DURATION_MS);

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.988 + 0.32;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.tilt += p.vTilt;

        // Smooth fade-out in final 35% of burst
        p.alpha = progress > 0.65 ? Math.max(0, 1 - (progress - 0.65) / 0.35) : 1;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const flutter = Math.max(0.2, Math.abs(Math.cos(p.tilt)));
          ctx.fillRect(
            -p.size / 2,
            (-p.size * p.aspect * flutter) / 2,
            p.size,
            p.size * p.aspect * flutter
          );
        }
        ctx.restore();
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        onComplete();
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [burst, onComplete]);

  if (!burst) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 w-full h-full"
    />
  );
}
