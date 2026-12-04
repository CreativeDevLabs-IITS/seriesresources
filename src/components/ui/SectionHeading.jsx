import RevealText from "./RevealText";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  size = "large",
  className = "",
}) {
  return (
    <div
      className={`section-heading section-heading--${align} section-heading--${size} ${className}`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <RevealText as="h2" by="lines" className="headline">
        {title}
      </RevealText>
      {subtitle && (
        <RevealText as="p" by="lines" delay={0.15} className="subtitle">
          {subtitle}
        </RevealText>
      )}
    </div>
  );
}
