import { useEffect, useRef } from 'react';

interface BinaryRainCanvasProps {
  enabled: boolean;
  speed: 'slow' | 'normal' | 'fast';
  intensity: 'low' | 'medium' | 'high';
  glow: boolean;
  theme: 'dark' | 'light';
  reducedMotionOverride: boolean;
}

interface DropStream {
  x: number;
  y: number;
  speed: number;
  fontSize: number;
  length: number;
  opacity: number;
  tone: 'neonBlue' | 'electricCyan' | 'laserBlue';
  digits: string[];
}

export function BinaryRainCanvas({
  enabled,
  speed,
  intensity,
  glow,
  theme,
  reducedMotionOverride,
}: BinaryRainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || reducedMotionOverride) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let isTabVisible = document.visibilityState !== 'hidden';
    let width = window.innerWidth;
    let height = window.innerHeight;
    let drops: DropStream[] = [];

    const speedMultiplier = speed === 'slow' ? 0.55 : speed === 'fast' ? 1.65 : 1.0;
    const densitySpacing = intensity === 'low' ? 38 : intensity === 'high' ? 18 : 26;

    const pickTone = (): DropStream['tone'] => {
      const r = Math.random();
      if (r < 0.28) return 'electricCyan';
      if (r < 0.52) return 'laserBlue';
      return 'neonBlue';
    };

    const createStream = (xPos: number, startRandomY: boolean): DropStream => {
      const length = 9 + Math.floor(Math.random() * 14);
      const digits = Array.from({ length }, () => (Math.random() > 0.5 ? '1' : '0'));
      return {
        x: xPos,
        y: startRandomY ? Math.random() * height : -Math.random() * 260,
        speed: (0.9 + Math.random() * 1.9) * speedMultiplier,
        fontSize: 13 + Math.floor(Math.random() * 4),
        length,
        opacity:
          theme === 'dark'
            ? 0.26 + Math.random() * 0.58
            : 0.1 + Math.random() * 0.22,
        tone: pickTone(),
        digits,
      };
    };

    const initStreams = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const columns = Math.max(8, Math.floor(width / densitySpacing));
      drops = [];
      for (let i = 0; i < columns; i++) {
        const jitter = (Math.random() - 0.5) * (densitySpacing * 0.6);
        const x = Math.max(8, Math.min(width - 16, i * densitySpacing + jitter));
        drops.push(createStream(x, true));
      }
    };

    initStreams();

    const handleResize = () => {
      initStreams();
    };

    const handleVisibility = () => {
      isTabVisible = document.visibilityState !== 'hidden';
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      animationFrameId = requestAnimationFrame(renderFrame);
      if (!isTabVisible) {
        lastTime = now;
        return;
      }

      const delta = Math.min(48, now - lastTime);
      lastTime = now;
      const frameScale = delta / 16.67;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < drops.length; i++) {
        const stream = drops[i];
        stream.y += stream.speed * frameScale * 1.45;

        if (Math.random() < 0.04) {
          const idx = Math.floor(Math.random() * stream.digits.length);
          stream.digits[idx] = stream.digits[idx] === '1' ? '0' : '1';
        }

        ctx.font = `600 ${stream.fontSize}px "JetBrains Mono", monospace`;

        for (let k = 0; k < stream.length; k++) {
          const charY = stream.y - k * (stream.fontSize + 3);
          if (charY < -20 || charY > height + 20) continue;

          const trailFade = 1 - k / stream.length;
          const alpha = stream.opacity * trailFade;

          if (k === 0) {
            if (theme === 'dark') {
              // Leading digit: bright Ice Blue / Electric Cyan head
              ctx.fillStyle =
                stream.tone === 'electricCyan'
                  ? `rgba(0, 229, 255, ${Math.min(0.98, alpha + 0.3)})`
                  : `rgba(139, 232, 255, ${Math.min(0.98, alpha + 0.28)})`;
              if (glow) {
                ctx.shadowColor =
                  stream.tone === 'electricCyan'
                    ? 'rgba(0, 229, 255, 0.85)'
                    : 'rgba(0, 191, 255, 0.85)';
                ctx.shadowBlur = 12;
              } else {
                ctx.shadowBlur = 0;
              }
            } else {
              ctx.fillStyle =
                stream.tone === 'electricCyan'
                  ? `rgba(2, 132, 199, ${alpha + 0.14})`
                  : `rgba(22, 119, 255, ${alpha + 0.14})`;
              ctx.shadowBlur = 0;
            }
          } else {
            if (theme === 'dark') {
              if (glow && k <= 3) {
                ctx.shadowColor = 'rgba(0, 229, 255, 0.35)';
                ctx.shadowBlur = 6;
              } else {
                ctx.shadowBlur = 0;
              }

              if (stream.tone === 'electricCyan') {
                ctx.fillStyle = `rgba(0, 229, 255, ${alpha * 0.82})`;
              } else if (stream.tone === 'laserBlue') {
                ctx.fillStyle = `rgba(22, 119, 255, ${alpha * 0.92})`;
              } else {
                ctx.fillStyle = `rgba(0, 191, 255, ${alpha * 0.85})`;
              }
            } else {
              ctx.shadowBlur = 0;
              ctx.fillStyle =
                stream.tone === 'electricCyan'
                  ? `rgba(8, 145, 178, ${alpha * 0.65})`
                  : `rgba(22, 119, 255, ${alpha * 0.65})`;
            }
          }

          ctx.fillText(stream.digits[k], stream.x, charY);
        }

        ctx.shadowBlur = 0;

        if (stream.y - stream.length * (stream.fontSize + 3) > height) {
          drops[i] = createStream(stream.x, false);
        }
      }
    };

    animationFrameId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [enabled, speed, intensity, glow, theme, reducedMotionOverride]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div
        className={
          theme === 'dark'
            ? 'absolute inset-0 bg-gradient-to-b from-[#030914]/82 via-[#071B35]/62 to-[#030914]/88'
            : 'absolute inset-0 bg-gradient-to-b from-slate-50/88 via-sky-50/76 to-slate-100/90'
        }
      />
    </div>
  );
}
