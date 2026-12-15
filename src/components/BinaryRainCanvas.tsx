import { useEffect, useRef } from 'react';

interface BinaryRainCanvasProps {
  speed: 'slow' | 'normal' | 'fast';
  intensity: 'low' | 'medium' | 'high';
  glow: boolean;
  theme: 'dark' | 'light';
}

interface DropStream {
  x: number;
  y: number;
  speed: number;
  fontSize: number;
  length: number;
  opacity: number;
  layer: 'far' | 'near';
  tone: 'neonBlue' | 'electricCyan' | 'laserBlue';
  digits: string[];
}

export function BinaryRainCanvas({
  speed,
  intensity,
  glow,
  theme,
}: BinaryRainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speedRef = useRef(speed);
  const glowRef = useRef(glow);
  const themeRef = useRef(theme);

  speedRef.current = speed;
  glowRef.current = glow;
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let drops: DropStream[] = [];

    const densitySpacing = intensity === 'low' ? 32 : intensity === 'high' ? 16 : 22;

    const pickTone = (): DropStream['tone'] => {
      const r = Math.random();
      if (r < 0.34) return 'electricCyan';
      if (r < 0.56) return 'laserBlue';
      return 'neonBlue';
    };

    const createStream = (
      xPos: number,
      startRandomY: boolean,
      layer: 'far' | 'near'
    ): DropStream => {
      const isNear = layer === 'near';
      const length = isNear ? 12 + Math.floor(Math.random() * 14) : 9 + Math.floor(Math.random() * 10);
      const digits = Array.from({ length }, () => (Math.random() > 0.5 ? '1' : '0'));
      return {
        x: xPos,
        y: startRandomY ? Math.random() * height : -Math.random() * 260,
        speed: isNear ? 1.35 + Math.random() * 1.9 : 0.65 + Math.random() * 0.95,
        fontSize: isNear ? 14 + Math.floor(Math.random() * 4) : 11 + Math.floor(Math.random() * 2),
        length,
        opacity: isNear ? 0.52 + Math.random() * 0.44 : 0.22 + Math.random() * 0.28,
        layer,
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

      const columns = Math.max(10, Math.floor(width / densitySpacing));
      drops = [];
      for (let i = 0; i < columns; i++) {
        const jitter = (Math.random() - 0.5) * (densitySpacing * 0.55);
        const x = Math.max(6, Math.min(width - 16, i * densitySpacing + jitter));
        const layer: 'far' | 'near' = i % 3 === 0 ? 'far' : 'near';
        drops.push(createStream(x, true, layer));
        if (intensity !== 'low' && i % 2 === 0) {
          drops.push(createStream(Math.min(width - 14, x + densitySpacing * 0.45), true, 'far'));
        }
      }
    };

    initStreams();

    const handleResize = () => {
      initStreams();
    };

    window.addEventListener('resize', handleResize);

    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      animationFrameId = requestAnimationFrame(renderFrame);

      const delta = Math.min(48, now - lastTime);
      lastTime = now;
      const currentSpeed = speedRef.current;
      const baseMultiplier =
        currentSpeed === 'slow' ? 0.58 : currentSpeed === 'fast' ? 1.65 : 1.05;
      const accessibilityScale = prefersReduced ? 0.35 : 1;
      const frameScale = (delta / 16.67) * baseMultiplier * accessibilityScale;
      const isDark = themeRef.current === 'dark';
      const useGlow = glowRef.current;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < drops.length; i++) {
        const stream = drops[i];
        stream.y += stream.speed * frameScale * 1.45;

        if (Math.random() < 0.055) {
          const idx = Math.floor(Math.random() * stream.digits.length);
          stream.digits[idx] = stream.digits[idx] === '1' ? '0' : '1';
        }

        ctx.font = `${stream.layer === 'near' ? 700 : 500} ${stream.fontSize}px "JetBrains Mono", monospace`;

        const effectiveOpacity = isDark ? stream.opacity : stream.opacity * 0.42;

        for (let k = 0; k < stream.length; k++) {
          const charY = stream.y - k * (stream.fontSize + 3);
          if (charY < -20 || charY > height + 20) continue;

          const trailFade = Math.pow(1 - k / stream.length, 1.15);
          const alpha = effectiveOpacity * trailFade;

          if (k === 0) {
            if (isDark) {
              ctx.fillStyle =
                stream.layer === 'near'
                  ? `rgba(224, 248, 255, ${Math.min(1, alpha + 0.35)})`
                  : `rgba(139, 232, 255, ${Math.min(0.95, alpha + 0.25)})`;
              if (useGlow) {
                ctx.shadowColor =
                  stream.tone === 'electricCyan'
                    ? 'rgba(0, 229, 255, 0.95)'
                    : 'rgba(0, 191, 255, 0.92)';
                ctx.shadowBlur = stream.layer === 'near' ? 16 : 8;
              } else {
                ctx.shadowBlur = 0;
              }
            } else {
              ctx.fillStyle =
                stream.tone === 'electricCyan'
                  ? `rgba(2, 132, 199, ${alpha + 0.16})`
                  : `rgba(22, 119, 255, ${alpha + 0.16})`;
              ctx.shadowBlur = 0;
            }
          } else {
            if (isDark) {
              if (useGlow && stream.layer === 'near' && k <= 4) {
                ctx.shadowColor =
                  stream.tone === 'electricCyan'
                    ? 'rgba(0, 229, 255, 0.55)'
                    : 'rgba(0, 191, 255, 0.45)';
                ctx.shadowBlur = 8;
              } else {
                ctx.shadowBlur = 0;
              }

              if (stream.tone === 'electricCyan') {
                ctx.fillStyle = `rgba(0, 229, 255, ${Math.min(0.95, alpha * 0.92)})`;
              } else if (stream.tone === 'laserBlue') {
                ctx.fillStyle = `rgba(22, 119, 255, ${Math.min(0.95, alpha * 0.96)})`;
              } else {
                ctx.fillStyle = `rgba(0, 191, 255, ${Math.min(0.95, alpha * 0.92)})`;
              }
            } else {
              ctx.shadowBlur = 0;
              ctx.fillStyle =
                stream.tone === 'electricCyan'
                  ? `rgba(8, 145, 178, ${alpha * 0.72})`
                  : `rgba(22, 119, 255, ${alpha * 0.72})`;
            }
          }

          ctx.fillText(stream.digits[k], stream.x, charY);
        }

        ctx.shadowBlur = 0;

        if (stream.y - stream.length * (stream.fontSize + 3) > height) {
          drops[i] = createStream(stream.x, false, stream.layer);
        }
      }
    };

    animationFrameId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [intensity]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div
        className={
          theme === 'dark'
            ? 'absolute inset-0 bg-gradient-to-b from-[#030914]/52 via-[#071B35]/32 to-[#030914]/58'
            : 'absolute inset-0 bg-gradient-to-b from-slate-50/84 via-sky-50/72 to-slate-100/86'
        }
      />
    </div>
  );
}
