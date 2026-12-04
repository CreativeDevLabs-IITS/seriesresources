import { useRef } from "react";

/**
 * Glass card with a cursor-tracked glow and gentle tilt on hover.
 */
export default function GlowCard({ children, className = "", tone = "primary", ...rest }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  return (
    <div
      ref={ref}
      className={`glow-card glow-card--${tone} ${className}`}
      onMouseMove={handleMove}
      {...rest}
    >
      {children}
    </div>
  );
}
