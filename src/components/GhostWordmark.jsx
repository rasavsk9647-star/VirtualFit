import { forwardRef } from "react";

const LETTERS = ["F", "I", "T"];

const GhostWordmark = forwardRef(function GhostWordmark({ letterRefs }, ref) {
  return (
    <div className="ghost" ref={ref} aria-hidden="true">
      {LETTERS.map((ch, i) => (
        <span
          key={ch}
          ref={(el) => {
            letterRefs.current[i] = el;
          }}
        >
          {ch}
        </span>
      ))}
    </div>
  );
});

export default GhostWordmark;
