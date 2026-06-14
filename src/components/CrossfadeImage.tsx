import { useRef, useEffect } from 'react';

interface CrossfadeImageProps {
  images: string[];
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  interval?: number;
}

const FADE_MS = 600;

export function CrossfadeImage({
  images,
  alt = '',
  className = '',
  style,
  interval = 5000,
}: CrossfadeImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (images.length === 0) return;

    // Preload all images
    images.forEach(src => {
      const img = new window.Image();
      img.src = src;
    });

    // Set initial opacities
    imgRefs.current.forEach((el, i) => {
      if (el) el.style.opacity = i === 0 ? '1' : '0';
    });

    let raf: number | null = null;
    let isRunning = false;
    const idx = { current: 0 };

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const fadeTo = (el: HTMLImageElement, to: number, ms: number): Promise<void> =>
      new Promise(resolve => {
        if (raf !== null) cancelAnimationFrame(raf);
        const from = parseFloat(el.style.opacity) || 0;
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - t0) / ms, 1);
          el.style.opacity = String(from + (to - from) * easeOutCubic(p));
          if (p < 1) {
            raf = requestAnimationFrame(step);
          } else {
            el.style.opacity = String(to);
            raf = null;
            resolve();
          }
        };
        raf = requestAnimationFrame(step);
      });

    const advance = async () => {
      if (isRunning) return;
      isRunning = true;
      const cur = imgRefs.current[idx.current];
      if (cur) await fadeTo(cur, 0, FADE_MS);
      idx.current = (idx.current + 1) % images.length;
      const next = imgRefs.current[idx.current];
      if (next) await fadeTo(next, 1, FADE_MS);
      isRunning = false;
    };

    const timerId = setInterval(advance, interval);

    return () => {
      clearInterval(timerId);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [images, interval]);

  return (
    <div ref={containerRef} className={className} style={{ position: 'relative', ...style }}>
      {images.map((src, i) => (
        <img
          key={src}
          ref={el => { imgRefs.current[i] = el; }}
          src={src}
          alt={i === 0 ? alt : ''}
          draggable={false}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
