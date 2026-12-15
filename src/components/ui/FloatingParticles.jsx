import { useState } from "react";

function makeParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: Math.random() * 3 + 1.5,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * -20,
    drift: (Math.random() - 0.5) * 60,
  }));
}

/**
 * Decorative drifting motes — a lightweight atmosphere layer for sections
 * that want more motion than the network canvas without its cost.
 */
export default function FloatingParticles({ count = 14, className = "" }) {
  const [particles] = useState(() => makeParticles(count));

  return (
    <div className={`particle-field ${className}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
