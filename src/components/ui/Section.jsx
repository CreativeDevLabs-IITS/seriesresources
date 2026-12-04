import { useRegisterSection } from "../../context/SectionContext";

/**
 * Standard vertical section wrapper: registers with the nav/progress
 * system and stamps the big background section number.
 */
export default function Section({
  id,
  label,
  number,
  children,
  className = "",
  fullHeight = true,
  bleed = false,
  ...rest
}) {
  const ref = useRegisterSection(id, label);

  return (
    <section
      ref={ref}
      id={id}
      data-section-id={id}
      className={`section ${fullHeight ? "" : "section--auto"} ${bleed ? "section--bleed" : ""} ${className}`}
      {...rest}
    >
      {number && <span className="section-number">{number}</span>}
      {children}
    </section>
  );
}
