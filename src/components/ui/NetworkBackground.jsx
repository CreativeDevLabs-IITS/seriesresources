import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/gsap";

const PALETTE = ["#377DFF", "#00D9FF", "#8957FF"];

/**
 * Lightweight canvas network of glowing, drifting, interconnected nodes.
 * Used as an atmospheric backdrop; purely decorative (aria-hidden).
 */
export default function NetworkBackground({
  density = 0.00009,
  maxLinkDistance = 160,
  className = "",
  interactive = true,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduceMotion = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(18, Math.floor(width * height * density));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.8,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (interactive) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 190;
          if (dist < repelRadius && dist > 0.01) {
            // Same-pole-magnet repulsion: stronger and snappier the closer the
            // pointer gets, so nodes visibly flee rather than gently drift.
            const force = (1 - dist / repelRadius) ** 2 * 5.5;
            n.x += (dx / dist) * force;
            n.y += (dy / dist) * force;
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxLinkDistance) {
            ctx.strokeStyle = `rgba(55, 125, 255, ${0.18 * (1 - dist / maxLinkDistance)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 8;
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = requestAnimationFrame(step);
    }

    const handlePointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);

    if (interactive) window.addEventListener("pointermove", handlePointer);

    if (!reduceMotion) {
      rafId = requestAnimationFrame(step);
    } else {
      step();
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      if (interactive) window.removeEventListener("pointermove", handlePointer);
    };
  }, [density, maxLinkDistance, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`network-bg ${className}`}
      aria-hidden="true"
    />
  );
}
