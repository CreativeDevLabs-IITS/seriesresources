import { useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

/**
 * Glass card with a cursor-tracked glow and an interactive 3D tilt + lift
 * on hover, for a more tactile, engaging feel when presenting live.
 */
export default function GlowCard({ children, className = "", tone = "primary", ...rest }) {
  const ref = useRef(null);
  const quick = useRef(null);

  const ensureQuick = () => {
    if (quick.current || !ref.current || prefersReducedMotion()) return;
    quick.current = {
      rx: gsap.quickTo(ref.current, "rotationX", { duration: 0.5, ease: "power3.out" }),
      ry: gsap.quickTo(ref.current, "rotationY", { duration: 0.5, ease: "power3.out" }),
      y: gsap.quickTo(ref.current, "y", { duration: 0.5, ease: "power3.out" }),
    };
  };

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    if (prefersReducedMotion()) return;
    ensureQuick();
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    quick.current?.ry(px * 10);
    quick.current?.rx(-py * 10);
  };

  const handleEnter = () => {
    if (prefersReducedMotion()) return;
    ensureQuick();
    quick.current?.y(-6);
  };

  const handleLeave = () => {
    if (!quick.current) return;
    quick.current.rx(0);
    quick.current.ry(0);
    quick.current.y(0);
  };

  return (
    <div
      ref={ref}
      className={`glow-card glow-card--${tone} ${className}`}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </div>
  );
}
