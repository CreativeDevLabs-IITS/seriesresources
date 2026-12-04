import { useLayoutEffect, useRef } from "react";
import { gsap, SplitText, prefersReducedMotion } from "../../lib/gsap";

/**
 * SplitText-driven headline/paragraph reveal. Splits by `by` ("words" |
 * "chars" | "lines") and staggers a masked rise-and-fade in, either
 * immediately (`trigger="mount"`) or when scrolled into view.
 */
export default function RevealText({
  as: Tag = "div",
  children,
  by = "words",
  trigger = "scroll",
  start = "top 80%",
  stagger = 0.045,
  delay = 0,
  className = "",
  ...rest
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 });
      return undefined;
    }

    let split;
    let ctx = gsap.context(() => {
      const type = by === "lines" ? "lines" : `${by},lines`;
      split = new SplitText(el, {
        type,
        mask: "lines",
        linesClass: "reveal-line",
        wordsClass: "reveal-word",
        charsClass: "reveal-char",
      });
      const targets = split[by] || split.words;

      gsap.set(targets, { yPercent: 115, opacity: 0 });
      gsap.set(el, { opacity: 1 });

      const anim = {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        stagger,
        delay,
      };

      if (trigger === "mount") {
        gsap.to(targets, anim);
      } else {
        gsap.to(targets, {
          ...anim,
          scrollTrigger: { trigger: el, start },
        });
      }
    }, el);

    return () => {
      ctx.revert();
      split?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Tag ref={ref} className={`reveal-text ${className}`} style={{ opacity: 0 }} {...rest}>
      {children}
    </Tag>
  );
}
