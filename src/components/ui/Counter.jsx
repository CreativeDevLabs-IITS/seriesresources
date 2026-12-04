import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

export default function Counter({ to, prefix = "", suffix = "", decimals = 0, duration = 1.6, className = "" }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion()) {
      el.textContent = `${prefix}${to}${suffix}`;
      return undefined;
    }

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: to,
      duration,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate: () => {
        el.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`;
      },
    });

    return () => tween.kill();
  }, [to, prefix, suffix, decimals, duration]);

  return <span ref={ref} className={`counter ${className}`}>{`${prefix}0${suffix}`}</span>;
}
