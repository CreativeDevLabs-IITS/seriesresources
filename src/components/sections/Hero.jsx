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

    const stage = rootRef.current;
    const magnets = gsap.utils.toArray(".hero-magnetic", stage).map((el) => ({
      el,
      active: false,
    }));

    const REPEL_RADIUS = 260;
    const REPEL_STRENGTH = 42;

    const handlePointerMove = (e) => {
      magnets.forEach((m) => {
        const rect = m.el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const nearestX = Math.max(rect.left, Math.min(e.clientX, rect.right));
        const nearestY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
        const proximity = Math.hypot(nearestX - e.clientX, nearestY - e.clientY);

        if (proximity < REPEL_RADIUS) {
          m.active = true;
          const angle = Math.atan2(cy - e.clientY, cx - e.clientX);
          const force = (1 - proximity / REPEL_RADIUS) ** 2 * REPEL_STRENGTH;
          gsap.to(m.el, {
            x: Math.cos(angle) * force,
            y: Math.sin(angle) * force,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else if (m.active) {
          m.active = false;
          gsap.to(m.el, {
            x: 0,
            y: 0,
            duration: 1.6,
            ease: "elastic.out(1, 0.45)",
            overwrite: "auto",
          });
        }
      });
    };

    const handlePointerLeave = () => {
      magnets.forEach((m) => {
        if (!m.active) return;
        m.active = false;
        gsap.to(m.el, {
          x: 0,
          y: 0,
          duration: 1.6,
          ease: "elastic.out(1, 0.45)",
          overwrite: "auto",
        });
      });
    };

    stage?.addEventListener("pointermove", handlePointerMove);
    stage?.addEventListener("pointerleave", handlePointerLeave);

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

    return () => {
      stage?.removeEventListener("pointermove", handlePointerMove);
      stage?.removeEventListener("pointerleave", handlePointerLeave);
      ctx.revert();
    };
  }, []);

  return (
    <Section id="hero" label="The Web" number="00" className="hero" fullHeight>
      <div ref={rootRef} className="hero__stage">
        <NetworkBackground density={0.00012} />
        <FloatingParticles count={16} />
        <div className="hero-glow atmosphere" />

        <div className="section-inner hero__content">
          <span className="eyebrow hero-eyebrow hero-magnetic">A Report on Living in the IT Era</span>

          <RevealText as="h1" by="chars" trigger="mount" delay={0.4} stagger={0.02} className="headline hero__title hero-magnetic">
            THE WEB.
          </RevealText>

          <RevealText as="p" by="words" trigger="mount" delay={1.1} className="subtitle hero__subtitle hero-magnetic">
            From Information to Interaction. From Interaction to Intelligence.
          </RevealText>

          <div className="hero-meta hero__meta hero-magnetic">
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
