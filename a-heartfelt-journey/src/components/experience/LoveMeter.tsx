import { useState } from "react";
import { motion } from "framer-motion";
import { useExperience } from "./ExperienceProvider";
import { celebrate } from "@/lib/celebrate";

const STEPS = [
  { value: 12, label: "warming up..." },
  { value: 38, label: "okay, that's a lot" },
  { value: 67, label: "hmm, the bar is struggling" },
  { value: 89, label: "careful now" },
  { value: 100, label: "maximum reached." },
  { value: 100, label: "...the meter is broken." },
  { value: 100, label: "999,999% ❤" },
];

export function LoveMeter() {
  const [i, setI] = useState(-1);
  const { findSecret } = useExperience();
  const step = i >= 0 ? STEPS[i] : null;
  const done = i >= STEPS.length - 1;
  const pct = step?.value ?? 0;

  return (
    <div className="glass w-full rounded-3xl p-6 sm:p-8">
      <p className="font-display text-xl text-foreground sm:text-2xl">How much do I love you?</p>

      <div className="relative mt-6 h-3 w-full overflow-hidden rounded-full bg-foreground/10">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-[image:var(--gradient-love)]"
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 60, damping: 16 }}
        />
        {done && (
          <motion.div
            className="absolute inset-0 rounded-full bg-[image:var(--gradient-love)]"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl tabular-nums text-foreground sm:text-4xl"
        >
          {done ? "999,999%" : `${pct}%`}
        </motion.span>
        <span className="text-xs text-muted-foreground">{step?.label ?? "starts at zero"}</span>
      </div>

      <button
        disabled={done}
        onClick={() => {
          const next = Math.min(i + 1, STEPS.length - 1);
          setI(next);
          if (next === STEPS.length - 1) {
            findSecret("meter");
            celebrate("big");
          }
        }}
        className="btn-soft mt-6 w-full disabled:opacity-60"
      >
        {done ? "yeah, that sounds about right" : i < 0 ? "Press this" : "Press it again"}
      </button>
    </div>
  );
}
