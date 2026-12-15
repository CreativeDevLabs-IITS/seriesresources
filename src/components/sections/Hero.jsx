import { useLayoutEffect, useRef } from "react";
import Section from "../ui/Section";
import NetworkBackground from "../ui/NetworkBackground";
import FloatingParticles from "../ui/FloatingParticles";
import RevealText from "../ui/RevealText";
import ScrollCue from "../ui/ScrollCue";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

export default function Hero() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out" }
      );
      gsap.fromTo(
        ".hero-meta",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1.3, ease: "power3.out" }
      );
      gsap.fromTo(
        ".hero-cue",
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 1.8, ease: "power2.out" }
      );
      gsap.to(".hero-glow", {
        scale: 1.15,
        opacity: 0.8,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Cinematic "camera push" exit: as the hero scrolls away, the content
      // zooms in and dissolves rather than cutting flatly to the next section.
      gsap.to(".hero__content, .hero__cue", {
        scale: 1.16,
        opacity: 0,
        filter: "blur(8px)",
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".network-bg", {
        yPercent: 18,
        scale: 1.1,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="hero" label="The Web" number="00" className="hero" fullHeight>
      <div ref={rootRef} className="hero__stage">
        <NetworkBackground density={0.00012} />
        <FloatingParticles count={16} />
        <div className="hero-glow atmosphere" />

        <div className="section-inner hero__content">
          <span className="eyebrow hero-eyebrow">A Report on Living in the IT Era</span>

          <RevealText as="h1" by="chars" trigger="mount" delay={0.4} stagger={0.02} className="headline hero__title">
            THE WEB.
          </RevealText>

          <RevealText as="p" by="words" trigger="mount" delay={1.1} className="subtitle hero__subtitle">
            From Information to Interaction. From Interaction to Intelligence.
          </RevealText>

          <div className="hero-meta hero__meta">
            <span>1989 — Present</span>
            <span className="hero__meta-divider" />
            <span>Three Generations of the World Wide Web</span>
          </div>
        </div>

        <div className="hero-cue hero__cue">
          <ScrollCue label="Scroll to begin the journey" />
        </div>

        <div className="hero__fade" aria-hidden="true" />
      </div>
    </Section>
  );
}
