import { useLayoutEffect, useRef } from "react";
import { BrainCircuit, Cloud, Users2, Boxes, Network } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import NetworkBackground from "../ui/NetworkBackground";
import GlowCard from "../ui/GlowCard";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

const THEMES = [
  { icon: BrainCircuit, title: "AI-Powered Services", text: "Search, writing, recommendations, and assistants now reason alongside billions of daily requests." },
  { icon: Cloud, title: "Cloud-Based Platforms", text: "Software and storage live on remote servers, available instantly from any device, anywhere." },
  { icon: Users2, title: "Online Collaboration", text: "Teams co-create documents, designs, and code together in real time, regardless of location." },
  { icon: Boxes, title: "On-Demand Digital Services", text: "Banking, learning, shopping, and entertainment increasingly happen entirely inside the browser." },
  { icon: Network, title: "Decentralized Experiments", text: "Blockchain-based tools continue testing new models for ownership, identity, and trust online." },
];

export default function WebToday() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".today-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".today-grid", start: "top 80%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <Section id="web-today" label="The Web Today" number="04" className="today" fullHeight={false}>
      <NetworkBackground density={0.00007} interactive={false} />
      <div ref={rootRef} className="section-inner">
        <SectionHeading
          eyebrow="Chapter Six — Right Now"
          title={<>THE WEB IS <span className="gradient">STILL EVOLVING.</span></>}
          subtitle="Each generation didn't replace the last — it layered on top of it. Today's Web runs on static pages, social platforms, and experimental decentralized tools, all at once."
        />

        <div className="today-grid">
          {THEMES.map((t) => {
            const Icon = t.icon;
            return (
              <GlowCard className="today-card" key={t.title}>
                <Icon size={22} />
                <h4>{t.title}</h4>
                <p className="body-text">{t.text}</p>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
