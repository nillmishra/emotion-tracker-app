import React from "react";
import clsx from "clsx";

export default function Input({ className, ...props }) {
  return (
    <input
      className={clsx(
        "w-full rounded-lg bg-white border border-neutral-300 px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-500",
        "focus:outline-none focus:ring-2 focus:ring-black focus:border-black",
        className
      )}
      {...props}
    />
  );
}