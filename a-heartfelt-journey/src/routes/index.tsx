import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Stage } from "@/components/experience/Stage";
import { Typewriter } from "@/components/experience/Typewriter";
import { HiddenHeart } from "@/components/experience/HiddenHeart";
import { Countdown } from "@/components/experience/Countdown";
import { useUnlocked } from "@/components/experience/Locked";
import { config, openingLines } from "@/config/experience";
import { celebrate } from "@/lib/celebrate";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Hey, ${config.herName} — I made you something` },
      {
        name: "description",
        content: "A small interactive story, written for one person, on one very specific day.",
      },
      { property: "og:title", content: `Hey, ${config.herName} — I made you something` },
      {
        property: "og:description",
        content: "A small interactive story, written for one person.",
      },
    ],
  }),
  component: Opening,
});

function Opening() {
  const navigate = useNavigate();
  const [line, setLine] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const last = line >= openingLines.length - 1;
  const { ready, unlocked } = useUnlocked();

  useEffect(() => {
    if (last) return;
    const t = setTimeout(() => setLine((l) => l + 1), 2600);
    return () => clearTimeout(t);
  }, [line, last]);

  const start = () => {
    celebrate("small");
    setLeaving(true);
    setTimeout(() => navigate({ to: "/surprise" }), 750);
  };

  return (
    <Stage hearts density={22} chrome={ready && unlocked}>
      <motion.section
        animate={leaving ? { opacity: 0, scale: 1.08, filter: "blur(18px)" } : {}}
        transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
        className="relative mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-6 text-center"
      >
        {ready && unlocked && (
          <HiddenHeart
            id="opening"
            message="You found the first one. There are five hidden across this whole thing. Good luck."
            className="left-[12%] top-[22%] sm:left-[16%]"
          />
        )}

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground"
        >
          for you, only you
        </motion.p>

        <div className="mt-8 flex min-h-[8.5rem] items-center justify-center sm:min-h-[10rem]">
          <AnimatePresence mode="wait">
            <motion.h1
              key={line}
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(10px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-gradient font-display text-4xl leading-tight sm:text-6xl"
            >
              <Typewriter text={openingLines[line]!} speed={52} />
            </motion.h1>
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {last && (
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mt-6 flex flex-col items-center gap-8"
            >
              {ready && unlocked ? (
                <button onClick={start} className="btn-love group">
                  Start the surprise
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              ) : (
                <p className="max-w-sm text-sm text-muted-foreground">
                  The rest of this unlocks by itself on {config.dateLabel}. Save this page  it'll
                  open the moment your day starts.
                </p>
              )}
              <Countdown />
            </motion.div>
          )}
        </AnimatePresence>

        {!last && (
          <button
            onClick={() => setLine(openingLines.length - 1)}
            className="absolute bottom-10 text-[11px] tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            skip ahead
          </button>
        )}
      </motion.section>
    </Stage>
  );
}