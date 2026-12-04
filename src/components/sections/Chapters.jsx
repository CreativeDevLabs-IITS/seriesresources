import Section from "../ui/Section";
import HorizontalScroll from "../ui/HorizontalScroll";
import HorizontalHint from "../ui/HorizontalHint";
import RevealText from "../ui/RevealText";
import Web1Panel from "./chapters/Web1Panel";
import Web2Panel from "./chapters/Web2Panel";
import Web3Panel from "./chapters/Web3Panel";

export default function Chapters() {
  return (
    <Section id="chapters" label="Web 1.0 → 2.0 → 3.0" className="chapters" bleed>
      <div className="chapters__intro section-inner">
        <span className="eyebrow">Three Chapters, One Presentation</span>
        <RevealText as="h2" by="words" className="headline chapters__intro-title">
          The Web, In Three Acts.
        </RevealText>
        <HorizontalHint label="Scroll to step through each generation" />
      </div>
      <HorizontalScroll label="chapters" className="chapters__scroll">
        <Web1Panel />
        <Web2Panel />
        <Web3Panel />
      </HorizontalScroll>
    </Section>
  );
}
