import React from "react";

export const Slot = React.forwardRef(({ children, ...props }, ref) => {
  return React.cloneElement(children, { ref, ...props });
});
Slot.displayName = "Slot";