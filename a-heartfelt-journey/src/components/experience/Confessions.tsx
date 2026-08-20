import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { confessions } from "@/config/experience";
import { useExperience } from "./ExperienceProvider";
import { celebrate } from "@/lib/celebrate";

export function Confessions() {
  const [open, setOpen] = useState<number | null>(null);
  const [read, setRead] = useState<number[]>([]);
  const { findSecret } = useExperience();

  const toggle = (i: number) => {
    setOpen((cur) => (cur === i ? null : i));
    setRead((r) => {
      if (r.includes(i)) return r;
      const next = [...r, i];
      if (next.length === confessions.length) {
        findSecret("confession");
        celebrate("small");
      }
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {confessions.map((c, i) => {
        const isOpen = open === i;
        return (
          <motion.div
            key={c.title}
            layout
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className={`glass relative overflow-hidden rounded-3xl transition-shadow duration-500 ${
              isOpen ? "shadow-[var(--shadow-glow)]" : ""
            }`}
          >
            <button
              onClick={() => toggle(i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
            >
              <span className="font-display text-base text-foreground sm:text-lg">{c.title}</span>
              <span
                className={`text-xs text-muted-foreground transition-transform duration-500 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                ✦
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="relative px-5 pb-6 sm:px-7">
                    <motion.p
                      initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ delay: 0.12, duration: 0.6 }}
                      className="max-w-xl text-sm leading-relaxed text-muted-foreground"
                    >
                      {c.body}
                    </motion.p>
                    <div className="pointer-events-none absolute inset-0">
                      {[0, 1, 2, 3].map((p) => (
                        <span
                          key={p}
                          className="absolute animate-rise text-[var(--particle)] opacity-70"
                          style={{
                            left: `${12 + p * 23}%`,
                            bottom: 0,
                            fontSize: 9 + p * 2,
                            animationDuration: `${4 + p}s`,
                            animationDelay: `${p * 0.4}s`,
                          }}
                        >
                          ♥
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      <p className="pt-2 text-center text-[11px] text-muted-foreground">
        {read.length}/{confessions.length} opened
      </p>
    </div>
  );
}
