import { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";

const HorizontalScrollContext = createContext({ containerAnimation: null, isHorizontal: false });

export function useHorizontalScroll() {
  return useContext(HorizontalScrollContext);
}

/**
 * Pins a track and translates its panels horizontally as the user scrolls
 * vertically, mirroring the classic GSAP ScrollTrigger "horizontal chapters"
 * pattern. Falls back to a plain vertical stack below the `mobileBreakpoint`,
 * since forcing horizontal pin-scroll on small screens hurts usability.
 */
export default function HorizontalScroll({
  children,
  className = "",
  panelClassName = "",
  mobileBreakpoint = 900,
  onProgress,
  label,
}) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [ctxValue, setCtxValue] = useState({ containerAnimation: null, isHorizontal: false });

  useLayoutEffect(() => {
    const panelCount = Array.isArray(children) ? children.length : 1;
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: `(min-width: ${mobileBreakpoint + 1}px)`,
        isMobile: `(max-width: ${mobileBreakpoint}px)`,
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions;

        if (!isDesktop || reduceMotion) {
          setCtxValue({ containerAnimation: null, isHorizontal: false });
          return undefined;
        }

        const panels = gsap.utils.toArray(trackRef.current.children);
        const scrollTween = gsap.to(panels, {
          xPercent: -100 * (panelCount - 1),
          ease: "none",
          scrollTrigger: {
            id: label,
            trigger: containerRef.current,
            pin: true,
            scrub: 0.8,
            snap: panelCount > 1 ? 1 / (panelCount - 1) : false,
            end: () => `+=${containerRef.current.offsetWidth * (panelCount - 1)}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => onProgress?.(self.progress),
          },
        });

        setCtxValue({ containerAnimation: scrollTween, isHorizontal: true });

        return () => {
          scrollTween.scrollTrigger?.kill();
          scrollTween.kill();
        };
      }
    );

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [ctxValue.isHorizontal]);

  return (
    <HorizontalScrollContext.Provider value={ctxValue}>
      <div ref={containerRef} className={`h-scroll ${className}`}>
        <div ref={trackRef} className={`h-scroll__track ${ctxValue.isHorizontal ? "is-horizontal" : "is-stacked"}`}>
          {Array.isArray(children)
            ? children.map((child, i) => (
                <div className={`h-scroll__panel ${panelClassName}`} key={i}>
                  {child}
                </div>
              ))
            : <div className={`h-scroll__panel ${panelClassName}`}>{children}</div>}
        </div>
      </div>
    </HorizontalScrollContext.Provider>
  );
}
