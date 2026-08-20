import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { config } from "@/config/experience";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    done: ms === 0,
    d: Math.floor(ms / 86400000),
    h: Math.floor((ms / 3600000) % 24),
    m: Math.floor((ms / 60000) % 60),
    s: Math.floor((ms / 1000) % 60),
  };
}

export function Countdown() {
  const target = new Date(config.birthday).getTime();
  const [t, setT] = useState(() => diff(target));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!mounted) return <div className="h-24" />;

  if (t.done) {
    return (
      <motion.p
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="font-display text-xl text-foreground sm:text-2xl"
      >
        It's here. Happy birthday, {config.herName}.
      </motion.p>
    );
  }

  const cells = [
    { v: t.d, l: "days" },
    { v: t.h, l: "hours" },
    { v: t.m, l: "mins" },
    { v: t.s, l: "secs" },
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
        Until your special day
      </p>
      <div className="mt-3 flex gap-2 sm:gap-3">
        {cells.map((c) => (
          <div key={c.l} className="glass min-w-[4.2rem] rounded-2xl px-3 py-3 text-center">
            <div className="font-display text-2xl tabular-nums text-foreground sm:text-3xl">
              {String(c.v).padStart(2, "0")}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
              {c.l}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
