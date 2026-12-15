import { useLayoutEffect, useRef } from "react";
import Section from "../ui/Section";
import RevealText from "../ui/RevealText";
import NetworkBackground from "../ui/NetworkBackground";
import FloatingParticles from "../ui/FloatingParticles";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

export default function Conclusion() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".conclusion-glow",
        { scale: 0.6, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 60%" },
        }
      );
      gsap.fromTo(
        ".conclusion-line",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 65%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <Section id="conclusion" label="Conclusion" number="05" className="conclusion">
      <div ref={rootRef} className="conclusion__scope">
        <NetworkBackground density={0.0001} maxLinkDistance={200} />
        <FloatingParticles count={12} />
        <div className="conclusion-glow atmosphere" />
        <div className="section-inner conclusion__content">
          <span className="eyebrow">In Closing</span>
          <RevealText as="h2" by="words" trigger="scroll" className="headline conclusion__title">
            THE WEB CHANGED EVERYTHING.
          </RevealText>

          <p className="conclusion-line body-text conclusion__body">
            In little more than three decades, the Web moved from static pages a single author could publish, to platforms millions of people could shape together, to an emerging vision where software understands meaning and communities can own their own digital infrastructure.
          </p>
          <p className="conclusion-line body-text conclusion__body">
            It is still being written. Whatever the next chapter of the Web looks like, it will be built on the same idea Tim Berners-Lee started with in 1989 — that information, and the people who hold it, work better when they&rsquo;re connected.
          </p>
        </div>
      </div>
    </Section>
  );
}
