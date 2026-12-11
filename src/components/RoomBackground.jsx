import { forwardRef } from "react";

const RoomBackground = forwardRef(function RoomBackground(_, ref) {
  return <div className="room" ref={ref} />;
});

export default RoomBackground;
