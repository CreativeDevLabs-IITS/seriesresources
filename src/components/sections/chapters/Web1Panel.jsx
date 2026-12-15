import { useLayoutEffect, useRef } from "react";
import { Image as ImageIcon, Link as LinkIcon, Users, Radio } from "lucide-react";
import RevealText from "../../ui/RevealText";
import HorizontalHint from "../../ui/HorizontalHint";
import { gsap, prefersReducedMotion } from "../../../lib/gsap";
import { useHorizontalScroll } from "../../ui/HorizontalScroll";

const CHARACTERISTICS = [
  "Static HTML pages — content set once by the author, the same for every visitor",
  "One-way, “read-only” communication: publishers spoke, audiences only read",
  "Little to no interactivity beyond following a blue underlined hyperlink",
  "Pages hand-coded with HTML tables for layout, inline styles, and tiled GIF backgrounds",
];

const TECH = ["HTML", "Basic CSS", "GIF Images", "Hit Counters", "Guestbooks", "Dial-up Modems"];
const EXAMPLES = ["GeoCities", "Yahoo! Directory", "Early Amazon.com", "Netscape Navigator"];

export default function Web1Panel() {
  const rootRef = useRef(null);
  const typedRef = useRef(null);
  const { containerAnimation, isHorizontal } = useHorizontalScroll();

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const scrollTriggerConfig = isHorizontal
        ? { trigger: rootRef.current, containerAnimation, start: "left 75%", end: "left 15%", scrub: 0.6 }
        : { trigger: rootRef.current, start: "top 70%" };

      const tl = gsap.timeline({ scrollTrigger: scrollTriggerConfig });

      tl.fromTo(".web1-browser", { opacity: 0, scale: 0.85, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" })
        .fromTo(".web1-chrome-dot", { scale: 0 }, { scale: 1, stagger: 0.08, duration: 0.3 }, "-=0.3")
        .fromTo(".web1-navbar", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.1")
        .fromTo(".web1-block", { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.5 }, "-=0.1")
        .fromTo(".web1-counter", { opacity: 0 }, { opacity: 1, duration: 0.4 });

      if (typedRef.current) {
        const full = typedRef.current.dataset.text || "";
        const typeTl = gsap.timeline({ scrollTrigger: scrollTriggerConfig });
        const obj = { i: 0 };
        typeTl.to(obj, {
          i: full.length,
          duration: 1.4,
          ease: "none",
          onUpdate: () => {
            typedRef.current.textContent = full.slice(0, Math.round(obj.i));
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [containerAnimation, isHorizontal]);

  return (
    <div ref={rootRef} className="chapter chapter--web1">
      <div className="chapter__scrim chapter__scrim--mono" />
      <div className="section-inner chapter__grid">
        <div className="chapter__copy chapter__copy--roomy">
          <span className="eyebrow">Chapter Three — 1990s</span>
          <RevealText as="h2" by="lines" className="headline chapter__title">
            THE READ-ONLY WEB.
          </RevealText>
          <p className="subtitle">
            The first Web was a library, not a conversation. Anyone could read it — almost no one but its author could change it.
          </p>

          <ul className="chapter__list">
            {CHARACTERISTICS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <div className="chapter__tags">
            {TECH.map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>

          <div className="chapter__examples">
            <span className="chapter__examples-label">Historical examples</span>
            <p className="body-text">{EXAMPLES.join(" · ")}</p>
          </div>

          <HorizontalHint label="Scroll for Web 2.0" />
        </div>

        <div className="web1-browser retro-browser">
          <div className="retro-browser__titlebar">
            <span className="web1-chrome-dot retro-dot" />
            <span className="web1-chrome-dot retro-dot" />
            <span className="web1-chrome-dot retro-dot" />
            <span className="retro-browser__title">Netscape Navigator — Welcome.html</span>
          </div>
          <div className="retro-browser__address">
            <LinkIcon size={11} /> http://www.geocities.com/~webpage/index.html
          </div>
          <div className="retro-browser__body">
            <div className="web1-navbar retro-navbar">
              HOME &nbsp;|&nbsp; ABOUT &nbsp;|&nbsp; LINKS &nbsp;|&nbsp; GUESTBOOK
            </div>
            <div className="web1-block retro-marquee">
              <Radio size={12} /> <span ref={typedRef} data-text="WELCOME TO MY HOMEPAGE... BEST VIEWED AT 800x600..." />
            </div>
            <div className="web1-block retro-hero">
              <ImageIcon size={28} />
              <span>under_construction.gif</span>
            </div>
            <div className="web1-block retro-text">
              This page is dedicated to my favorite hobby. Thanks for stopping by! Please sign my guestbook below.
            </div>
            <div className="web1-counter retro-counter">
              <Users size={12} /> Visitors: 00042117
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
