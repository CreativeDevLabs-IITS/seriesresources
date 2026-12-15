import { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";

const HorizontalScrollContext = createContext({ containerAnimation: null, isHorizontal: false });

export function useHorizontalScroll() {
  return useContext(HorizontalScrollContext);
}

function scrollToTarget(target) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 3) });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

/**
 * Pins a track and translates its panels horizontally as the user scrolls
 * vertically, mirroring the classic GSAP ScrollTrigger "horizontal chapters"
 * pattern. Falls back to a plain vertical stack below the `mobileBreakpoint`,
 * since forcing horizontal pin-scroll on small screens hurts usability.
 *
 * While pinned, panels also get a cinematic depth crossfade (scale / opacity
 * / blur, driven by distance from the active panel) layered on top of the
 * slide, and `onReady` exposes a `seekTo(index)` jump so other UI (chapter
 * tabs, nav) can snap straight to a given panel.
 */
export default function HorizontalScroll({
  children,
  className = "",
  panelClassName = "",
  mobileBreakpoint = 900,
  onProgress,
  onReady,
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
        const panels = gsap.utils.toArray(trackRef.current.children);

        if (!isDesktop || reduceMotion) {
          setCtxValue({ containerAnimation: null, isHorizontal: false });
          onReady?.({
            seekTo: (i) => {
              const panel = panels[i];
              if (panel) scrollToTarget(panel);
            },
            panelCount,
          });
          return undefined;
        }

        const updateDepth = (self) => {
          onProgress?.(self.progress);
          const raw = self.progress * (panelCount - 1);
          panels.forEach((panel, i) => {
            const dist = Math.min(Math.abs(raw - i), 1);
            gsap.set(panel, {
              scale: 1 - dist * 0.1,
              opacity: 1 - dist * 0.55,
              filter: dist > 0.02 ? `blur(${(dist * 4).toFixed(2)}px)` : "none",
            });
          });
        };

        // Snapping is handled manually below (see snapToNearest) rather than
        // via ScrollTrigger's built-in `snap`, which fights Lenis: both would
        // try to drive the scroll position on the same frame, and Lenis's own
        // momentum keeps overriding GSAP's snap tween before it settles.
        const scrollTween = gsap.to(panels, {
          xPercent: -100 * (panelCount - 1),
          ease: "none",
          scrollTrigger: {
            id: label,
            trigger: containerRef.current,
            pin: true,
            scrub: 0.8,
            end: () => `+=${containerRef.current.offsetWidth * (panelCount - 1)}`,
            invalidateOnRefresh: true,
            onUpdate: updateDepth,
          },
        });

        if (scrollTween.scrollTrigger) updateDepth(scrollTween.scrollTrigger);

        setCtxValue({ containerAnimation: scrollTween, isHorizontal: true });
        onReady?.({
          seekTo: (i) => {
            const st = scrollTween.scrollTrigger;
            if (!st) return;
            const target = st.start + (i / (panelCount - 1)) * (st.end - st.start);
            scrollToTarget(target);
          },
          panelCount,
        });

        // Once the user stops scrolling (Lenis stops emitting "scroll"
        // events) inside the pinned range, ease the rest of the way to
        // whichever panel is nearest so a slide always ends up centered.
        // No "is a snap in flight" guard here on purpose: Lenis silently
        // drops onComplete when a scrollTo() tween gets interrupted by
        // real scroll input, which previously left such a flag stuck
        // true forever and permanently disabled snapping. The progress
        // diff-threshold below is what makes this idempotent instead.
        const steps = panelCount - 1;
        let snapTimer = null;

        const snapToNearest = () => {
          const st = scrollTween.scrollTrigger;
          if (!st || !st.isActive || steps <= 0) return;
          const targetProgress = gsap.utils.clamp(0, 1, Math.round(st.progress * steps) / steps);
          if (Math.abs(st.progress - targetProgress) < 0.002) return;
          const targetY = st.start + targetProgress * (st.end - st.start);
          const lenis = window.__lenis;
          if (lenis) {
            lenis.scrollTo(targetY, {
              duration: 0.42,
              easing: (t) => 1 - Math.pow(1 - t, 5),
            });
          } else {
            window.scrollTo({ top: targetY, behavior: "smooth" });
          }
        };

        const handleLenisScroll = () => {
          const st = scrollTween.scrollTrigger;
          if (!st || !st.isActive) return;
          clearTimeout(snapTimer);
          snapTimer = setTimeout(snapToNearest, 70);
        };

        // Deferred one frame past mount so window.__lenis (set up by a
        // sibling effect) is guaranteed to exist before we attach to it.
        const attachRaf = requestAnimationFrame(() => {
          window.__lenis?.on("scroll", handleLenisScroll);
        });

        return () => {
          cancelAnimationFrame(attachRaf);
          clearTimeout(snapTimer);
          window.__lenis?.off("scroll", handleLenisScroll);
          scrollTween.scrollTrigger?.kill();
          scrollTween.kill();
          gsap.set(panels, { clearProps: "transform,opacity,filter" });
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
