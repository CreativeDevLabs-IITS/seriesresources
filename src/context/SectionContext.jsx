import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const SectionContext = createContext(null);

export function SectionProvider({ children }) {
  const registry = useRef(new Map());
  const [order, setOrder] = useState([]);
  const [activeId, setActiveId] = useState(null);

  const register = useCallback((id, el, label) => {
    registry.current.set(id, { el, label });
    setOrder(Array.from(registry.current, ([key, value]) => ({ id: key, label: value.label })));
    return () => {
      registry.current.delete(id);
      setOrder(Array.from(registry.current, ([key, value]) => ({ id: key, label: value.label })));
    };
  }, []);

  useEffect(() => {
    if (order.length === 0) return undefined;

    // A plain intersection-ratio comparison breaks down for very tall,
    // pinned sections (the horizontal chapters), whose ratio relative to
    // their own huge scroll height stays small even while fully on screen.
    // Instead, pick whichever registered section currently spans the
    // vertical center of the viewport.
    let rafId = null;

    const evaluate = () => {
      rafId = null;
      const centerY = window.innerHeight / 2;
      let bestId = null;
      let bestDistance = Infinity;

      for (const { id } of order) {
        const el = registry.current.get(id)?.el;
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= centerY && rect.bottom >= centerY) {
          bestId = id;
          break;
        }
        const distance = rect.top > centerY ? rect.top - centerY : centerY - rect.bottom;
        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = id;
        }
      }

      if (bestId) setActiveId(bestId);
    };

    const scheduleEvaluate = () => {
      if (rafId == null) rafId = requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate);

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
    };
  }, [order]);

  const value = useMemo(
    () => ({ register, sections: order, activeId, registry }),
    [register, order, activeId]
  );

  return <SectionContext.Provider value={value}>{children}</SectionContext.Provider>;
}

export function useSectionRegistry() {
  const ctx = useContext(SectionContext);
  if (!ctx) throw new Error("useSectionRegistry must be used within SectionProvider");
  return ctx;
}

/** Registers a DOM node under `id`/`label` so Nav can track and jump to it. */
export function useRegisterSection(id, label) {
  const ref = useRef(null);
  const { register } = useSectionRegistry();

  useEffect(() => {
    if (!ref.current) return undefined;
    return register(id, ref.current, label);
  }, [register, id, label]);

  return ref;
}
