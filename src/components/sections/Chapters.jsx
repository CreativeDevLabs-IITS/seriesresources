import { useState } from "react";
import Section from "../ui/Section";
import HorizontalScroll from "../ui/HorizontalScroll";
import HorizontalHint from "../ui/HorizontalHint";
import RevealText from "../ui/RevealText";
import Marquee from "../ui/Marquee";
import Web1Panel from "./chapters/Web1Panel";
import Web2Panel from "./chapters/Web2Panel";
import Web3Panel from "./chapters/Web3Panel";

const TABS = ["Web 1.0", "Web 2.0", "Web 3.0"];

const MARQUEE_ITEMS = [
  "HTML & HTTP",
  "Static Pages",
  "Social Platforms",
  "AJAX & APIs",
  "Cloud Hosting",
  "Blockchain",
  "Smart Contracts",
  "AI Agents",
  "Semantic Web",
  "Open Protocols",
];

export default function Chapters() {
  const [api, setApi] = useState(null);

  return (
    <Section id="chapters" label="Web 1.0 → 2.0 → 3.0" className="chapters" bleed>
      <div className="chapters__intro section-inner">
        <span className="eyebrow">Three Chapters, One Presentation</span>
        <RevealText as="h2" by="words" className="headline chapters__intro-title">
          The Web, In Three Acts.
        </RevealText>
        <div className="chapter-tabs">
          {TABS.map((label, i) => (
            <button
              type="button"
              className="chapter-tab"
              key={label}
              onClick={() => api?.seekTo(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <HorizontalHint label="Scroll to step through each generation" />
        <Marquee items={MARQUEE_ITEMS} />
      </div>
      <HorizontalScroll label="chapters" className="chapters__scroll" onReady={setApi}>
        <Web1Panel />
        <Web2Panel />
        <Web3Panel />
      </HorizontalScroll>
    </Section>
  );
}
