import React from "react";
import { Slot } from "./Slot.jsx";
import clsx from "clsx";

export default function Button({ variant = "primary", asChild, className, ...props }) {
  const Comp = asChild ? Slot : "button";
  const base = "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-all";
  const styles = {
    primary:
      "text-white bg-gradient-to-r from-brand via-cyan-500 to-indigo-500 hover:brightness-110 shadow-glow focus:outline-none focus:ring-2 focus:ring-cyan-400",
    outline:
      "text-white border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur",
    ghost: "text-zinc-300 hover:text-white hover:bg-white/5"
  };
  return <Comp className={clsx(base, styles[variant], className)} {...props} />;
}