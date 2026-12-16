import { useLayoutEffect, useRef } from "react";
import { Globe, Network, Link2 } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading";
import GlowCard from "../../ui/GlowCard";
import { gsap, prefersReducedMotion } from "../../../lib/gsap";
import { useHorizontalScroll } from "../../ui/HorizontalScroll";

const MILESTONES = [
  { year: "1969", text: "ARPANET sends its first message between two computers, the precursor to today's Internet." },
  { year: "1989", text: "Tim Berners-Lee, at CERN, proposes a system of linked documents he calls “the World Wide Web.”" },
  { year: "1990", text: "Berners-Lee writes the first browser, server, and the first web page ever published." },
  { year: "1991", text: "The World Wide Web is opened to the public outside CERN." },
  { year: "1993", text: "CERN places the Web's underlying code in the public domain, royalty-free, for everyone." },
  { year: "1994", text: "The W3C is founded to guide open web standards as the Web begins to scale globally." },
];

export default function OriginsHistoryPanel() {
  const rootRef = useRef(null);
  const { containerAnimation, isHorizontal } = useHorizontalScroll();

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const scrollTriggerConfig = isHorizontal
        ? { trigger: rootRef.current, containerAnimation, start: "left 75%", end: "left 15%", scrub: 0.6 }
        : { trigger: rootRef.current, start: "top 75%" };

      gsap.fromTo(
        gsap.utils.toArray(".origins-fade", rootRef.current),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: scrollTriggerConfig }
      );

      gsap.fromTo(
        gsap.utils.toArray(".milestone-item", rootRef.current),
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: scrollTriggerConfig,
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [containerAnimation, isHorizontal]);

  return (
    <div ref={rootRef} className="origins-panel origins-panel--history">
      <div className="chapter__scrim chapter__scrim--mono" />
      <div className="origins-panel__inner">
        <SectionHeading
          align="center"
          eyebrow="Chapter One — Origins"
          title={<>Two Layers, <span className="gradient">One Invention.</span></>}
        />

        <div className="origins-fade intro__definitions">
          <GlowCard className="intro__chip">
            <Network size={18} />
            <div>
              <h4>The Internet</h4>
              <p className="body-text">The physical and logical infrastructure — cables, satellites, routers, and protocols (TCP/IP) that connect devices worldwide.</p>
            </div>
          </GlowCard>
          <GlowCard className="intro__chip" tone="violet">
            <Globe size={18} />
            <div>
              <h4>The Web</h4>
              <p className="body-text">A service that runs on top of the Internet: pages, links, and browsers, built on HTTP, that let people navigate shared information.</p>
            </div>
          </GlowCard>
        </div>

        <p className="origins-fade body-text intro__credit">
          <Link2 size={14} />
          <span>
            Invented in <strong>1989</strong> by <strong>Tim Berners-Lee</strong> at CERN, the European particle physics laboratory — originally to help scientists share research across incompatible computer systems.
          </span>
        </p>

        <ol className="intro__timeline">
          {MILESTONES.map((m) => (
            <li className="milestone-item" key={m.year}>
              <span className="milestone-item__year">{m.year}</span>
              <span className="milestone-item__text">{m.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
