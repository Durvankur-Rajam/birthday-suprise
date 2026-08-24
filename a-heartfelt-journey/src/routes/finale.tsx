import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Stage } from "@/components/experience/Stage";
import { Locked } from "@/components/experience/Locked";
import { StoryFooter } from "@/components/experience/StoryFooter";
import { config, finale, secretIds } from "@/config/experience";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { celebrate } from "@/lib/celebrate";

export const Route = createFileRoute("/finale")({
  head: () => ({
    meta: [
      { title: `Happy Birthday, ${config.herName}` },
      { name: "description", content: "The end of the story — and the actual message." },
      { property: "og:title", content: `Happy Birthday, ${config.herName}` },
      { property: "og:description", content: "The end of the story — and the actual message." },
    ],
  }),
  component: FinaleRoom,
});

function FinaleRoom() {
  return (
    <Locked>
      <Finale />
    </Locked>
  );
}

function Finale() {
  const [step, setStep] = useState(0);
  const { secrets } = useExperience();

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 2400),
      setTimeout(() => setStep(2), 5200),
      setTimeout(() => {
        setStep(3);
        celebrate("big");
      }, 7200),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <Stage hearts density={20}>
      <section className="relative mx-auto flex min-h-[100svh] max-w-2xl flex-col items-center justify-center px-6 py-28 text-center">
        <AnimatePresence mode="wait">
          {step < 2 && (
            <motion.p
              key={step}
              initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(12px)", y: -12 }}
              transition={{ duration: 0.9 }}
              className="font-display text-2xl text-foreground sm:text-4xl"
            >
              {step === 0 ? finale.pause : finale.twist}
            </motion.p>
          )}
        </AnimatePresence>

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 26, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass w-full rounded-[2rem] p-7 text-left sm:p-10"
          >
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
              {finale.letter}
            </p>

            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="mt-10 border-t border-border pt-8 text-center"
              >
                <h1 className="text-gradient font-display text-3xl leading-tight sm:text-5xl">
                  Happy Birthday, {config.herName}
                </h1>
                <p className="mt-6 font-hand text-3xl text-foreground/90">— {config.yourName}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  {config.dateLabel}
                </p>
              </motion.div>
            )}
          </motion.div>
        )}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-10 space-y-4"
          >
            <p className="text-xs text-muted-foreground">
              {secrets.length === secretIds.length
                ? "You found every hidden heart. Of course you did."
                : `You found ${secrets.length} of ${secretIds.length} hidden hearts. Go back and look again?`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link to="/memories" className="btn-soft">
                Back to the memories
              </Link>
              <Link to="/" className="btn-soft">
                Watch it again
              </Link>
            </div>
          </motion.div>
        )}

        <StoryFooter note="Made by hand, at an unreasonable hour, for exactly one person." />
      </section>
    </Stage>
  );
}