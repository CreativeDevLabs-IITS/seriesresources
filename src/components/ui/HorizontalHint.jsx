import { ArrowRight } from "lucide-react";

export default function HorizontalHint({ label = "Scroll to continue the chapter" }) {
  return (
    <div className="horizontal-hint">
      <span>{label}</span>
      <span className="horizontal-hint__arrows">
        <ArrowRight size={12} />
        <ArrowRight size={12} />
        <ArrowRight size={12} />
      </span>
    </div>
  );
}
