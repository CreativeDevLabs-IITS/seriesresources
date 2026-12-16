import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import Section from "../ui/Section";
import RevealText from "../ui/RevealText";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

export default function References() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ref-cta",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: ".ref-cta", start: "top 85%" } }
      );
      gsap.fromTo(
        ".qa-screen",
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: ".qa-screen", start: "top 70%" } }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <Section id="references" label="Knowledge Check & Q&A" number="06" className="references">
      <div ref={rootRef} className="section-inner references__content">
        <span className="eyebrow">Knowledge Check</span>
        <h2 className="headline references__title">Test What You Remember.</h2>

        <div className="ref-cta">
          <p className="body-text">
            Fifteen questions on the Web&rsquo;s origins and evolution, a real-world scenario, and a short essay
            &mdash; see how much of the story stuck.
          </p>
          <a href="#/quiz" className="btn ref-cta__button">
            Take The Quiz <ArrowRight size={16} />
          </a>
        </div>

        <div className="qa-screen">
          <RevealText as="h2" by="chars" className="headline qa-screen__thanks">
            THANK YOU.
          </RevealText>
          <RevealText as="h3" by="chars" delay={0.3} className="headline qa-screen__questions text-gradient">
            QUESTIONS?
          </RevealText>
        </div>
      </div>
    </Section>
  );
}
