import { useLayoutEffect, useRef } from "react";
import { Globe, Network, Link2 } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import GlowCard from "../ui/GlowCard";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

const MILESTONES = [
  { year: "1969", text: "ARPANET sends its first message between two computers, the precursor to today's Internet." },
  { year: "1989", text: "Tim Berners-Lee, at CERN, proposes a system of linked documents he calls “the World Wide Web.”" },
  { year: "1990", text: "Berners-Lee writes the first browser, server, and the first web page ever published." },
  { year: "1991", text: "The World Wide Web is opened to the public outside CERN." },
  { year: "1993", text: "CERN places the Web's underlying code in the public domain, royalty-free, for everyone." },
  { year: "1994", text: "The W3C is founded to guide open web standards as the Web begins to scale globally." },
];

const DIAGRAM_NODES = [
  { id: "u1", x: 10, y: 20, kind: "user" },
  { id: "u2", x: 8, y: 78, kind: "user" },
  { id: "u3", x: 92, y: 24, kind: "user" },
  { id: "u4", x: 94, y: 82, kind: "user" },
  { id: "s1", x: 35, y: 15, kind: "site" },
  { id: "s2", x: 32, y: 55, kind: "site" },
  { id: "s3", x: 68, y: 40, kind: "site" },
  { id: "s4", x: 65, y: 80, kind: "site" },
  { id: "hub", x: 50, y: 50, kind: "hub" },
];

const DIAGRAM_LINKS = [
  ["u1", "s1"], ["u1", "hub"], ["u2", "s2"], ["u2", "hub"],
  ["u3", "s3"], ["u3", "hub"], ["u4", "s4"], ["u4", "hub"],
  ["hub", "s1"], ["hub", "s2"], ["hub", "s3"], ["hub", "s4"],
];

function pos(id) {
  return DIAGRAM_NODES.find((n) => n.id === id);
}

function neighborsOf(id) {
  const set = new Set([id]);
  DIAGRAM_LINKS.forEach(([a, b]) => {
    if (a === id) set.add(b);
    if (b === id) set.add(a);
  });
  return set;
}

export default function Introduction() {
  const rootRef = useRef(null);
  const svgRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".intro-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      gsap.utils.toArray(".milestone-item").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            delay: i * 0.05,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          }
        );
      });

      if (!prefersReducedMotion()) {
        const lines = gsap.utils.toArray(".diagram-link");
        gsap.set(lines, { strokeDasharray: 200, strokeDashoffset: 200 });
        gsap.to(lines, {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: ".web-diagram", start: "top 70%" },
        });

        gsap.fromTo(
          ".diagram-node",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "back.out(2)",
            scrollTrigger: { trigger: ".web-diagram", start: "top 70%" },
          }
        );

        gsap.to(".diagram-node--hub", {
          scale: 1.15,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.utils.toArray(".diagram-pulse").forEach((pulse, i) => {
          const [, b] = DIAGRAM_LINKS[i];
          const to = pos(b);
          gsap.fromTo(
            pulse,
            { opacity: 0 },
            {
              attr: { cx: to.x, cy: to.y },
              opacity: 1,
              duration: 2.2,
              repeat: -1,
              delay: i * 0.3,
              ease: "power1.inOut",
            }
          );
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleNodeEnter = (id) => {
    if (prefersReducedMotion()) return;
    const svg = svgRef.current;
    if (!svg) return;
    const connected = neighborsOf(id);
    svg.querySelectorAll(".diagram-link").forEach((line) => {
      const match = line.dataset.a === id || line.dataset.b === id;
      gsap.to(line, { opacity: match ? 1 : 0.08, strokeWidth: match ? 0.8 : 0.3, duration: 0.3, overwrite: "auto" });
    });
    svg.querySelectorAll(".diagram-node").forEach((node) => {
      gsap.to(node, { opacity: connected.has(node.dataset.id) ? 1 : 0.3, duration: 0.3, overwrite: "auto" });
    });
  };

  const handleNodeLeave = () => {
    if (prefersReducedMotion()) return;
    const svg = svgRef.current;
    if (!svg) return;
    svg.querySelectorAll(".diagram-link").forEach((line) => {
      gsap.to(line, { opacity: 1, strokeWidth: 0.3, duration: 0.3, overwrite: "auto" });
    });
    svg.querySelectorAll(".diagram-node").forEach((node) => {
      gsap.to(node, { opacity: 1, duration: 0.3, overwrite: "auto" });
    });
  };

  return (
    <Section id="introduction" label="Introduction" number="01" className="intro" fullHeight={false}>
      <div ref={rootRef} className="section-inner intro__grid">
        <div className="intro__text">
          <SectionHeading
            eyebrow="Chapter One — Origins"
            title={<>What Is The <span className="gradient">World Wide Web?</span></>}
            subtitle="The Web is a system of interlinked documents and resources, accessed through the Internet. It turned a global network of wires into a living library anyone could read, and — eventually — write to."
          />

          <div className="intro-fade intro__definitions">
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

          <p className="intro-fade body-text intro__credit">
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

        <div className="intro__visual intro-fade">
          <svg ref={svgRef} className="web-diagram" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
            {DIAGRAM_LINKS.map(([a, b], i) => {
              const pa = pos(a);
              const pb = pos(b);
              const id = `link-${i}`;
              return (
                <line
                  key={id}
                  id={id}
                  className="diagram-link"
                  data-a={a}
                  data-b={b}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                />
              );
            })}
            {DIAGRAM_LINKS.slice(0, 5).map(([a], i) => (
              <circle
                key={`pulse-${i}`}
                className="diagram-pulse"
                data-path={`link-${i}`}
                cx={pos(a).x}
                cy={pos(a).y}
                r="1.1"
              />
            ))}
            <circle
              className="diagram-hub-ring"
              cx={pos("hub").x}
              cy={pos("hub").y}
              r="7"
              fill="none"
            />
            {DIAGRAM_NODES.map((n) => (
              <g
                key={n.id}
                className={`diagram-node diagram-node--${n.kind}`}
                data-id={n.id}
                transform={`translate(${n.x} ${n.y})`}
                tabIndex={0}
                onMouseEnter={() => handleNodeEnter(n.id)}
                onMouseLeave={handleNodeLeave}
                onFocus={() => handleNodeEnter(n.id)}
                onBlur={handleNodeLeave}
              >
                <circle r={n.kind === "hub" ? 4.5 : n.kind === "site" ? 3 : 2.2} />
              </g>
            ))}
          </svg>
          <div className="intro__visual-caption">
            <span className="glow-dot-legend glow-dot-legend--user" /> People
            <span className="glow-dot-legend glow-dot-legend--site" /> Websites
            <span className="glow-dot-legend glow-dot-legend--hub" /> The Web
          </div>
        </div>
      </div>
    </Section>
  );
}
