import { useLayoutEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import Section from "../ui/Section";
import GlowCard from "../ui/GlowCard";
import RevealText from "../ui/RevealText";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

const SOURCES = [
  {
    org: "CERN",
    title: "The Birth of the Web",
    url: "https://home.cern/science/computing/birth-web",
    note: "The official history of how Tim Berners-Lee invented the World Wide Web at CERN in 1989.",
  },
  {
    org: "W3C",
    title: "Web Standards & the Semantic Web",
    url: "https://www.w3.org/standards/semanticweb/",
    note: "The World Wide Web Consortium's documentation on open web standards and the Semantic Web vision.",
  },
  {
    org: "Ethereum.org",
    title: "What Is Web3?",
    url: "https://ethereum.org/en/web3/",
    note: "An introduction to the blockchain-based Web3 movement, decentralization, and smart contracts.",
  },
];

export default function References() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ref-card",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".ref-grid", start: "top 85%" } }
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
    <Section id="references" label="References & Q&A" number="06" className="references">
      <div ref={rootRef} className="section-inner references__content">
        <span className="eyebrow">Sources</span>
        <h2 className="headline references__title">Where This Came From.</h2>

        <div className="ref-grid">
          {SOURCES.map((s) => (
            <GlowCard className="ref-card" key={s.title}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="ref-card__link">
                <span className="ref-card__org">{s.org}</span>
                <h4>{s.title} <ExternalLink size={13} /></h4>
                <p className="body-text">{s.note}</p>
              </a>
            </GlowCard>
          ))}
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
