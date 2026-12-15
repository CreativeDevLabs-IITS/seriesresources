import { useLayoutEffect, useRef, useState } from "react";
import { BookOpen, MessagesSquare, Sparkles } from "lucide-react";
import Section from "../ui/Section";
import HorizontalScroll, { useHorizontalScroll } from "../ui/HorizontalScroll";
import HorizontalHint from "../ui/HorizontalHint";
import RevealText from "../ui/RevealText";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

const GENERATIONS = [
  {
    id: "web1",
    tone: "mono",
    tag: "Web 1.0",
    title: "READ",
    rows: {
      "User Participation": "Passive — audiences only consume",
      "Content": "Static, author-published, rarely updated",
      "Interaction": "One-way; following links at most",
      "Technology": "HTML, basic CSS, dial-up connections",
      "Control & Ownership": "Centralized with the publisher / webmaster",
      "Examples": "GeoCities, early Yahoo!, Netscape",
    },
    icon: BookOpen,
    recipe: "You find a chicken adobo recipe on a personal homepage, type it out by hand, and that's the whole experience — read it, maybe print it.",
  },
  {
    id: "web2",
    tone: "vivid",
    tag: "Web 2.0",
    title: "READ + WRITE",
    rows: {
      "User Participation": "Active — anyone can publish and respond",
      "Content": "Dynamic, user-generated, constantly updated",
      "Interaction": "Two-way; comments, likes, shares, collaboration",
      "Technology": "APIs, AJAX, databases, cloud platforms",
      "Control & Ownership": "Centralized platforms host user content",
      "Examples": "YouTube, Facebook, Wikipedia, Google Docs",
    },
    icon: MessagesSquare,
    recipe: "You find the same recipe on a food blog, scroll through hundreds of comments and tweaks, watch a cooking video, and post your own results in the comments.",
  },
  {
    id: "web3",
    tone: "future",
    tag: "Web 3.0",
    title: "SEMANTIC + DECENTRALIZED",
    rows: {
      "User Participation": "Augmented by AI and, in some visions, user-owned",
      "Content": "Context-aware, machine-understandable data",
      "Interaction": "Intelligent recommendations; direct peer-to-peer options",
      "Technology": "AI, linked data, blockchain, smart contracts",
      "Control & Ownership": "A proposed shift toward user & community ownership",
      "Examples": "Ethereum, MetaMask — still early and evolving",
    },
    icon: Sparkles,
    recipe: "An assistant quietly understands you like Filipino comfort food and surfaces a trusted chicken adobo recipe, while, in parallel, decentralized services experiment with letting creators own and monetize recipes directly.",
  },
];

function GenerationPanel({ gen }) {
  const Icon = gen.icon;
  const { containerAnimation, isHorizontal } = useHorizontalScroll();
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const scrollTriggerConfig = isHorizontal
        ? { trigger: ref.current, containerAnimation, start: "left 70%", end: "left 20%", scrub: 0.6 }
        : { trigger: ref.current, start: "top 75%" };

      gsap.fromTo(
        ".evo-row",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, stagger: 0.07, duration: 0.5, ease: "power3.out", scrollTrigger: scrollTriggerConfig }
      );
      gsap.fromTo(
        ".evo-card",
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", scrollTrigger: scrollTriggerConfig }
      );
    }, ref);
    return () => ctx.revert();
  }, [containerAnimation, isHorizontal]);

  return (
    <div ref={ref} className={`evo-panel evo-panel--${gen.tone}`}>
      <div className="evo-card glass-card section-inner">
        <div className="evo-card__head">
          <Icon size={22} />
          <div>
            <span className="eyebrow evo-card__tag">{gen.tag}</span>
            <RevealText as="h3" by="words" className="headline evo-card__title">{gen.title}</RevealText>
          </div>
        </div>

        <dl className="evo-rows">
          {Object.entries(gen.rows).map(([k, v]) => (
            <div className="evo-row" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <div className="evo-recipe">
          <span className="chapter__examples-label">The chicken adobo example</span>
          <p className="body-text">{gen.recipe}</p>
        </div>
      </div>
    </div>
  );
}

export default function Evolution() {
  const [api, setApi] = useState(null);

  return (
    <Section id="evolution" label="The Evolution" bleed>
      <div className="chapters__intro section-inner">
        <span className="eyebrow">Side by Side</span>
        <RevealText as="h2" by="words" className="headline chapters__intro-title">
          Three Generations. One Evolving Web.
        </RevealText>
        <div className="chapter-tabs">
          {GENERATIONS.map((gen, i) => (
            <button
              type="button"
              className="chapter-tab"
              key={gen.id}
              onClick={() => api?.seekTo(i)}
            >
              {gen.tag}
            </button>
          ))}
        </div>
        <HorizontalHint label="Scroll to compare each generation" />
      </div>
      <HorizontalScroll label="evolution" className="evolution__scroll" onReady={setApi}>
        {GENERATIONS.map((gen) => (
          <GenerationPanel gen={gen} key={gen.id} />
        ))}
      </HorizontalScroll>
    </Section>
  );
}
