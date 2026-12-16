import Section from "../ui/Section";
import HorizontalScroll from "../ui/HorizontalScroll";
import OriginsIntroPanel from "./origins/OriginsIntroPanel";
import OriginsHistoryPanel from "./origins/OriginsHistoryPanel";

export default function Introduction() {
  return (
    <Section id="introduction" label="Introduction" number="01" className="intro" bleed>
      <HorizontalScroll label="origins" className="origins__scroll">
        <OriginsIntroPanel />
        <OriginsHistoryPanel />
      </HorizontalScroll>
    </Section>
  );
}
