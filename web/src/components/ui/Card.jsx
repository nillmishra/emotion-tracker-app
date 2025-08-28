import React from "react";
import clsx from "clsx";

export default function Card({ children, className }) {
  return (
    <div className={clsx("card-white p-6", className)}>
      {children}
    </div>
  );
}