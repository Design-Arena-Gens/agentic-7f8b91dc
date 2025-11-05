"use client";

import { useEffect, useRef } from "react";

export default function AnimatedBackground({ intensity = 0.6, hueShift = 220 }) {
  const ref = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });

    let width = canvas.width = canvas.offsetWidth * devicePixelRatio;
    let height = canvas.height = canvas.offsetHeight * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth * devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.setTransform(1,0,0,1,0,0);
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    const particles = Array.from({ length: 220 }, () => ({
      x: Math.random() * (width / devicePixelRatio),
      y: Math.random() * (height / devicePixelRatio),
      v: 0.6 + Math.random() * 1.2,
    }));

    let t = 0;

    const draw = () => {
      t += 0.003;
      ctx.fillStyle = "#05060a";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const nx = Math.sin((p.x * 0.004) + t) + Math.cos((p.y * 0.003) - t);
        const ny = Math.cos((p.x * 0.003) - t) - Math.sin((p.y * 0.004) + t);
        p.x += nx * p.v * intensity;
        p.y += ny * p.v * intensity;

        if (p.x < -10) p.x = width / devicePixelRatio + 10;
        if (p.x > width / devicePixelRatio + 10) p.x = -10;
        if (p.y < -10) p.y = height / devicePixelRatio + 10;
        if (p.y > height / devicePixelRatio + 10) p.y = -10;
      }

      // draw field lines
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < particles.length; i += 3) {
        const p = particles[i];
        const q = particles[(i + 7) % particles.length];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 80) {
          const alpha = Math.max(0, 1 - d / 80) * 0.35;
          ctx.strokeStyle = `hsla(${hueShift + (i % 40)}, 90%, 60%, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = "source-over";

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [intensity, hueShift]);

  return (
    <div className="absolute inset-0 -z-10">
      <canvas ref={ref} className="w-full h-[900px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,6,12,0)_0%,rgba(4,6,12,0)_40%,rgba(4,6,12,0.6)_70%,rgba(4,6,12,0.9)_100%)] pointer-events-none" />
    </div>
  );
}
