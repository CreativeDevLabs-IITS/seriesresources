import { useLayoutEffect, useRef } from "react";
import SectionHeading from "../../ui/SectionHeading";
import RevealText from "../../ui/RevealText";
import HorizontalHint from "../../ui/HorizontalHint";
import { gsap, prefersReducedMotion } from "../../../lib/gsap";
import { useHorizontalScroll } from "../../ui/HorizontalScroll";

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

export default function OriginsIntroPanel() {
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const { containerAnimation, isHorizontal } = useHorizontalScroll();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggerConfig = isHorizontal
        ? { trigger: rootRef.current, containerAnimation, start: "left 75%", end: "left 15%", scrub: 0.6 }
        : { trigger: rootRef.current, start: "top 75%" };

      if (!prefersReducedMotion()) {
        const lines = gsap.utils.toArray(".diagram-link", rootRef.current);
        gsap.set(lines, { strokeDasharray: 200, strokeDashoffset: 200 });
        gsap.to(lines, {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: scrollTriggerConfig,
        });

        gsap.fromTo(
          gsap.utils.toArray(".diagram-node", rootRef.current),
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "back.out(2)",
            scrollTrigger: scrollTriggerConfig,
          }
        );

        gsap.to(gsap.utils.toArray(".diagram-node--hub", rootRef.current), {
          scale: 1.15,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.utils.toArray(".diagram-pulse", rootRef.current).forEach((pulse, i) => {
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
  }, [containerAnimation, isHorizontal]);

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
    <div ref={rootRef} className="origins-panel origins-panel--intro">
      <div className="chapter__scrim chapter__scrim--vivid" />
      <div className="origins-panel__inner">
        <SectionHeading
          align="center"
          eyebrow="Chapter One — Origins"
          title={<>What Is The <span className="gradient">World Wide Web?</span></>}
        />

        <div className="origins-intro__row">
          <RevealText as="p" by="lines" delay={0.15} className="subtitle origins-intro__text">
            The Web is a system of interlinked documents and resources, accessed through the Internet. It turned a global network of wires into a living library anyone could read, and — eventually — write to.
          </RevealText>

          <div className="origins-diagram">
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

        <HorizontalHint label="Scroll for how it all began" />
      </div>
    </div>
  );
}
