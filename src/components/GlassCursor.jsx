import { forwardRef } from "react";

const GlassCursor = forwardRef(function GlassCursor(_, ref) {
  return (
    <div className="cur" ref={ref} aria-hidden="true">
      <div className="ring" />
      <div className="cdot" />
      <span className="lbl try">TRY ON</span>
      <span className="lbl drag">DRAG</span>
    </div>
  );
});

export default GlassCursor;
