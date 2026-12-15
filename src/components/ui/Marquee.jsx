/**
 * Infinite horizontal scrolling strip of short labels — a lightweight,
 * purely-CSS accent for sections that want a sense of continuous motion.
 */
export default function Marquee({ items, className = "" }) {
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track">
        {[...items, ...items].map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
