import { useLayoutEffect, useRef } from "react";
import { Heart, MessageCircle, Share2, Cloud, Database, Code2 } from "lucide-react";
import RevealText from "../../ui/RevealText";
import HorizontalHint from "../../ui/HorizontalHint";
import Counter from "../../ui/Counter";
import { gsap, prefersReducedMotion } from "../../../lib/gsap";
import { useHorizontalScroll } from "../../ui/HorizontalScroll";

const CARDS = [
  { user: "@maria.codes", text: "Just shipped my first app with the help of this community — could not have done it alone 🚀", likes: 842, comments: 56 },
  { user: "@globalvoices", text: "Live-editing our research notes together, from three different countries, in real time.", likes: 1200, comments: 134 },
  { user: "@dev.tips", text: "APIs + AJAX mean this page just updated without a single reload. Feel that?", likes: 530, comments: 41 },
];

const PILLARS = ["User-Generated Content", "Social Networking", "Real-Time Collaboration", "APIs & AJAX", "Databases", "Cloud Computing"];
const EXAMPLES = ["Facebook", "YouTube", "Wikipedia", "Instagram", "Google Docs"];

export default function Web2Panel() {
  const rootRef = useRef(null);
  const { containerAnimation, isHorizontal } = useHorizontalScroll();

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const scrollTriggerConfig = isHorizontal
        ? { trigger: rootRef.current, containerAnimation, start: "left 75%", end: "left 15%", scrub: 0.6 }
        : { trigger: rootRef.current, start: "top 70%" };

      gsap.fromTo(
        ".web2-card",
        { opacity: 0, y: 50, rotateZ: -2 },
        { opacity: 1, y: 0, rotateZ: 0, duration: 0.7, stagger: 0.15, ease: "power3.out", scrollTrigger: scrollTriggerConfig }
      );

      gsap.fromTo(
        ".web2-pillar",
        { opacity: 0, x: -16 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.06, scrollTrigger: scrollTriggerConfig }
      );

      gsap.to(".web2-avatar-ring", {
        rotate: 360,
        duration: 12,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".web2-online-dot", {
        scale: 1.4,
        opacity: 0.4,
        duration: 1,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        ease: "sine.inOut",
      });

      gsap.utils.toArray(".web2-link").forEach((el) => {
        gsap.set(el, { strokeDasharray: 120, strokeDashoffset: 120 });
        gsap.to(el, { strokeDashoffset: 0, duration: 1, scrollTrigger: scrollTriggerConfig });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [containerAnimation, isHorizontal]);

  return (
    <div ref={rootRef} className="chapter chapter--web2">
      <div className="chapter__scrim chapter__scrim--vivid" />
      <div className="section-inner chapter__grid chapter__grid--reverse">
        <div className="web2-stage">
          <svg className="web2-network" viewBox="0 0 300 220" aria-hidden="true">
            <line className="web2-link" x1="60" y1="40" x2="150" y2="110" />
            <line className="web2-link" x1="150" y1="110" x2="240" y2="50" />
            <line className="web2-link" x1="150" y1="110" x2="80" y2="180" />
            <line className="web2-link" x1="150" y1="110" x2="230" y2="175" />
          </svg>
          {CARDS.map((card) => (
            <div className="web2-card glass-card" key={card.user}>
              <div className="web2-card__head">
                <span className="web2-avatar">
                  <span className="web2-avatar-ring" />
                  <span className="web2-online-dot" />
                </span>
                <div>
                  <strong>{card.user}</strong>
                  <span className="web2-card__meta">Posted just now</span>
                </div>
              </div>
              <p>{card.text}</p>
              <div className="web2-card__actions">
                <span><Heart size={14} /> <Counter to={card.likes} /></span>
                <span><MessageCircle size={14} /> <Counter to={card.comments} /></span>
                <span><Share2 size={14} /></span>
              </div>
            </div>
          ))}
        </div>

        <div className="chapter__copy chapter__copy--roomy">
          <span className="eyebrow">Chapter Four — Early 2000s Onward</span>
          <RevealText as="h2" by="lines" className="headline chapter__title">
            THE READ-AND-WRITE WEB.
          </RevealText>
          <p className="subtitle">
            The audience became the author. Platforms turned every visitor into a publisher, and every page into a conversation.
          </p>

          <div className="chapter__pillars">
            {PILLARS.map((p) => (
              <span className="web2-pillar pill" key={p}>{p}</span>
            ))}
          </div>

          <div className="chapter__mini-grid">
            <div className="mini-stat"><Database size={16} /> Dynamic, database-driven pages</div>
            <div className="mini-stat"><Cloud size={16} /> Cloud-hosted platforms at global scale</div>
            <div className="mini-stat"><Code2 size={16} /> AJAX updates content without reloading</div>
          </div>

          <div className="chapter__examples">
            <span className="chapter__examples-label">Defining platforms</span>
            <p className="body-text">{EXAMPLES.join(" · ")}</p>
          </div>

          <HorizontalHint label="Scroll for Web 3.0" />
        </div>
      </div>
    </div>
  );
}
