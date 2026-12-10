import { useEffect, useRef } from 'react';

export type ConfettiIntensity = 'normal' | 'celebration' | 'grand';

interface ConfettiBurstProps {
  triggerKey: number;
  intensity?: ConfettiIntensity;
}

interface RibbonParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
  fadeRate: number;
  gravity: number;
}

const COLORS = [
  '#0071E3', // Apple Blue
  '#34C759', // Emerald
  '#FF9F0A', // Warm Gold
  '#AF52DE', // Royal Violet
  '#FF375F', // Coral Rose
  '#5AC8FA', // Sky Cyan
  '#FFD60A', // Bright Gold
];

function createWave(
  width: number,
  height: number,
  count: number,
  originX: number,
  originY: number,
  spreadAngle: number,
  baseAngle: number,
  speedRange: [number, number],
  fadeRate: number
): RibbonParticle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = baseAngle + (Math.random() - 0.5) * spreadAngle;
    const speed = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
    return {
      x: originX + (Math.random() - 0.5) * 60,
      y: originY + (Math.random() - 0.5) * 30,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      width: 7 + Math.random() * 7,
      height: 12 + Math.random() * 10,
      color: COLORS[i % COLORS.length],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.26,
      opacity: 1,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.08 + Math.random() * 0.07,
      fadeRate,
      gravity: 0.26 + Math.random() * 0.08,
    };
  });
}

export function ConfettiBurst({ triggerKey, intensity = 'normal' }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles: RibbonParticle[] = [];
    const timeouts: number[] = [];

    if (intensity === 'grand') {
      // Multi-wave long celebration for 100% perfect score!
      // Wave 1: Immediate twin side cannons + center burst
      particles.push(
        ...createWave(width, height, 65, width * 0.15, height * 0.72, 0.9, -Math.PI * 0.35, [11, 19], 0.008),
        ...createWave(width, height, 65, width * 0.85, height * 0.72, 0.9, -Math.PI * 0.65, [11, 19], 0.008),
        ...createWave(width, height, 55, width * 0.5, height * 0.48, 1.8, -Math.PI / 2, [9, 16], 0.009)
      );

      // Wave 2 (at 650ms)
      timeouts.push(
        window.setTimeout(() => {
          particles.push(
            ...createWave(width, height, 60, width * 0.25, height * 0.6, 1.2, -Math.PI * 0.42, [10, 18], 0.008),
            ...createWave(width, height, 60, width * 0.75, height * 0.6, 1.2, -Math.PI * 0.58, [10, 18], 0.008)
          );
        }, 650)
      );

      // Wave 3 (at 1400ms)
      timeouts.push(
        window.setTimeout(() => {
          particles.push(
            ...createWave(width, height, 70, width * 0.5, height * 0.55, 2.0, -Math.PI / 2, [10, 18], 0.008),
            ...createWave(width, height, 45, width * 0.12, height * 0.78, 0.8, -Math.PI * 0.33, [12, 20], 0.008),
            ...createWave(width, height, 45, width * 0.88, height * 0.78, 0.8, -Math.PI * 0.67, [12, 20], 0.008)
          );
        }, 1400)
      );

      // Wave 4 (at 2300ms)
      timeouts.push(
        window.setTimeout(() => {
          particles.push(
            ...createWave(width, height, 75, width * 0.35, height * 0.45, 1.7, -Math.PI / 2, [9, 16], 0.009),
            ...createWave(width, height, 75, width * 0.65, height * 0.45, 1.7, -Math.PI / 2, [9, 16], 0.009)
          );
        }, 2300)
      );

      // Wave 5 finale (at 3200ms)
      timeouts.push(
        window.setTimeout(() => {
          particles.push(
            ...createWave(width, height, 85, width * 0.5, height * 0.5, 2.2, -Math.PI / 2, [10, 17], 0.01)
          );
        }, 3200)
      );
    } else if (intensity === 'celebration') {
      particles.push(
        ...createWave(width, height, 60, width * 0.3, height * 0.45, 1.5, -Math.PI / 2, [8, 16], 0.016),
        ...createWave(width, height, 60, width * 0.7, height * 0.45, 1.5, -Math.PI / 2, [8, 16], 0.016)
      );
    } else {
      particles.push(
        ...createWave(width, height, 55, width * 0.5, height * 0.52, 1.45, -Math.PI / 2, [7, 15], 0.022)
      );
    }

    let animationFrameId = 0;
    let frame = 0;
    const maxFrames = intensity === 'grand' ? 380 : intensity === 'celebration' ? 160 : 95;

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(p.wobble) * 0.95;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.986;
        p.rotation += p.rotationSpeed;
        p.wobble += p.wobbleSpeed;

        if (p.y > height * 0.75 || frame > maxFrames * 0.65) {
          p.opacity = Math.max(0, p.opacity - p.fadeRate);
        }

        if (p.opacity <= 0) continue;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        const scaleX = Math.cos(p.wobble);
        ctx.scale(scaleX, 1);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-p.width / 2, -p.height / 2, p.width, p.height, 2);
        ctx.fill();
        ctx.restore();
      }

      if (frame < maxFrames) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      cancelAnimationFrame(animationFrameId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [triggerKey, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
