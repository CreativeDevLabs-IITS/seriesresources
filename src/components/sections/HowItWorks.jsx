import { useLayoutEffect, useRef, useState } from "react";
import { User, MonitorSmartphone, Server, Globe2, PackageCheck, LayoutTemplate } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

const STAGES = [
  {
    id: "user",
    icon: User,
    label: "User",
    title: "You type a URL",
    text: "It starts with a Uniform Resource Locator — like https://example.com/page — a human-readable address for a specific resource on the Web.",
  },
  {
    id: "browser",
    icon: MonitorSmartphone,
    label: "Browser",
    title: "The browser takes over",
    text: "Chrome, Safari, Firefox, Edge — the browser is software that interprets your request and prepares to fetch the page on your behalf.",
  },
  {
    id: "dns",
    icon: Globe2,
    label: "DNS",
    title: "DNS resolves the address",
    text: "The Domain Name System acts like the Internet's phonebook, translating example.com into a numeric IP address a computer can route to.",
  },
  {
    id: "server",
    icon: Server,
    label: "Web Server",
    title: "The request reaches a server",
    text: "Over HTTP, or securely over HTTPS, the request lands on a web server — a computer built to listen for and answer these requests.",
  },
  {
    id: "response",
    icon: PackageCheck,
    label: "Response",
    title: "The server responds",
    text: "The server gathers HTML, CSS, and JavaScript files — structure, style, and behavior — and sends them back as a response.",
  },
  {
    id: "website",
    icon: LayoutTemplate,
    label: "Website",
    title: "The website renders",
    text: "Your browser parses the HTML, applies the CSS, runs the JavaScript, and paints the finished, interactive website to your screen.",
  },
];

function scrollToTarget(target) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1, easing: (t) => 1 - Math.pow(1 - t, 3) });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}

export default function HowItWorks() {
  const rootRef = useRef(null);
  const pinRef = useRef(null);
  const packetRef = useRef(null);
  const fillRef = useRef(null);
  const stRef = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = prefersReducedMotion();
      const nodes = gsap.utils.toArray(".stage-node");
      const lastIndex = STAGES.length - 1;

      if (reduce) {
        gsap.set(packetRef.current, { xPercent: 0, left: "0%" });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: "+=350%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(lastIndex, Math.floor(self.progress * STAGES.length));
            setActive(idx);
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      STAGES.forEach((stage, i) => {
        const pct = (i / lastIndex) * 100;
        tl.to(
          packetRef.current,
          { left: `${pct}%`, duration: 1, ease: "power2.inOut" },
          i === 0 ? 0 : `>-0.1`
        );
        tl.to(
          fillRef.current,
          { scaleX: i / lastIndex, duration: 1, ease: "power2.inOut" },
          "<"
        );
        tl.fromTo(
          nodes[i],
          { scale: 1 },
          { scale: 1.18, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.out" },
          "<"
        );
      });

      gsap.to(".flow-particle", {
        opacity: 0.9,
        repeat: -1,
        duration: 1,
        stagger: { each: 0.3, from: "start" },
        yoyo: true,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const seekStage = (i) => {
    const st = stRef.current;
    if (!st) return;
    const target = st.start + (i / (STAGES.length - 1)) * (st.end - st.start);
    scrollToTarget(target);
  };

  return (
    <Section id="how-it-works" label="How the Web Works" number="02" className="flow" fullHeight={false}>
      <div ref={rootRef} className="section-inner">
        <SectionHeading
          eyebrow="Chapter Two — Mechanics"
          title={<>What Happens When You <span className="gradient">Hit Enter?</span></>}
          subtitle="Every page load is a tiny, instantaneous journey across the planet and back. Scroll to follow a single request from your screen to a server and home again — or click a stage to jump straight to it."
        />

        <div ref={pinRef} className="flow__pin">
          <div className="flow__track-wrap">
            <div className="flow__track">
              <div className="flow__rail">
                <div ref={fillRef} className="flow__rail-fill" />
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="flow-particle" style={{ left: `${(i / 4) * 100}%` }} />
                ))}
              </div>

              {STAGES.map((stage, i) => {
                const Icon = stage.icon;
                return (
                  <button
                    type="button"
                    className={`stage-node ${active === i ? "is-active" : ""}`}
                    key={stage.id}
                    style={{ left: `${(i / (STAGES.length - 1)) * 100}%` }}
                    onClick={() => seekStage(i)}
                    aria-label={`Jump to: ${stage.title}`}
                  >
                    <span className="stage-node__icon">
                      <Icon size={20} />
                    </span>
                    <span className="stage-node__label">{stage.label}</span>
                  </button>
                );
              })}

              <div ref={packetRef} className="flow__packet" aria-hidden="true" />
            </div>
          </div>

          <div className="flow__panels">
            {STAGES.map((stage, i) => (
              <div className={`flow__panel ${active === i ? "is-active" : ""}`} key={stage.id}>
                <span className="flow__panel-index">{String(i + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}</span>
                <h3>{stage.title}</h3>
                <p className="body-text">{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
