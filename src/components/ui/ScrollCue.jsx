import { ChevronDown } from "lucide-react";

export default function ScrollCue({ label = "Scroll to explore" }) {
  return (
    <div className="scroll-cue">
      <span className="scroll-cue__label">{label}</span>
      <span className="scroll-cue__track">
        <span className="scroll-cue__dot" />
      </span>
      <ChevronDown size={14} />
    </div>
  );
}
