import { useEffect, useState } from "react";
import { ArrowUp, Menu, X } from "lucide-react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { useSectionRegistry } from "../../context/SectionContext";

function scrollToTarget(target) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 3) });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Nav() {
  const { sections, activeId, registry } = useSectionRegistry();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        setProgress(self.progress);
        setShowTop(self.progress > 0.08);
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(e.key)) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      e.preventDefault();
      const ids = sections.map((s) => s.id);
      const currentIndex = Math.max(0, ids.indexOf(activeId));
      const dir = e.key === "ArrowDown" || e.key === "PageDown" ? 1 : -1;
      const nextIndex = gsap.utils.clamp(0, ids.length - 1, currentIndex + dir);
      const el = registry.current.get(ids[nextIndex])?.el;
      if (el) scrollToTarget(el);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [sections, activeId, registry]);

  const jump = (id) => {
    const el = registry.current.get(id)?.el;
    if (el) scrollToTarget(el);
    setOpen(false);
  };

  return (
    <>
      <div className="nav-progress" aria-hidden="true">
        <div className="nav-progress__fill" style={{ transform: `scaleY(${progress})` }} />
      </div>

      <nav className={`floating-nav ${open ? "is-open" : ""}`}>
        <button
          type="button"
          className="floating-nav__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle chapter navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
          <span className="floating-nav__current">
            {sections.find((s) => s.id === activeId)?.label ?? "THE WEB"}
          </span>
        </button>

        {open && (
          <ul className="floating-nav__list">
            {sections.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={s.id === activeId ? "is-active" : ""}
                  onClick={() => jump(s.id)}
                >
                  <span className="floating-nav__index">{String(i).padStart(2, "0")}</span>
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </nav>

      <button
        type="button"
        className={`scroll-top ${showTop ? "is-visible" : ""}`}
        onClick={() => scrollToTarget(0)}
        aria-label={`Scroll to top (${Math.round(progress * 100)}% read)`}
      >
        <svg className="scroll-top__ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle className="scroll-top__ring-track" cx="22" cy="22" r="19" />
          <circle
            className="scroll-top__ring-fill"
            cx="22"
            cy="22"
            r="19"
            style={{
              strokeDasharray: 2 * Math.PI * 19,
              strokeDashoffset: 2 * Math.PI * 19 * (1 - progress),
            }}
          />
        </svg>
        <ArrowUp size={18} />
      </button>
    </>
  );
}
