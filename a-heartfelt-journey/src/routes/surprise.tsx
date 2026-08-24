import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gift } from "lucide-react";
import { Stage } from "@/components/experience/Stage";
import { Locked } from "@/components/experience/Locked";
import { HiddenHeart } from "@/components/experience/HiddenHeart";
import { useExperience } from "@/components/experience/ExperienceProvider";
import { celebrate } from "@/lib/celebrate";
import { config } from "@/config/experience";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [
      { title: "Okay… now for the actual surprise" },
      { name: "description", content: "Open the box. There's something inside." },
      { property: "og:title", content: "Okay… now for the actual surprise" },
      { property: "og:description", content: "Open the box. There's something inside." },
    ],
  }),
  component: SurpriseRoom,
});

function SurpriseRoom() {
  return (
    <Locked>
      <Surprise />
    </Locked>
  );
}

const notes = [
  "I've been planning this for longer than I'll admit.",
  "Nothing here is a template. Every word is yours.",
  "Keep clicking. It gets better.",
];

function Surprise() {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const navigate = useNavigate();
  const { findSecret } = useExperience();

  const open = () => {
    setOpened(true);
    findSecret("gift");
    celebrate("big");
  };

  return (
    <Stage density={16}>
      <section className="relative mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-6 py-28 text-center">
        <HiddenHeart
          id="memories"
          message="Little known fact: I rewrote this line four times before it sounded like me."
          className="right-[10%] top-[18%]"
        />

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="box"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.4, filter: "blur(20px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-display text-2xl text-foreground sm:text-3xl">
                Okay… now for the actual surprise.
              </p>
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                It's in the box. You have to open it yourself — that's the rule.
              </p>

              <motion.button
                onClick={open}
                aria-label="Open the gift"
                animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                whileTap={{ scale: 0.92 }}
                className="glass mt-12 grid h-40 w-40 place-items-center rounded-[2rem] sm:h-48 sm:w-48"
              >
                <Gift className="h-16 w-16 text-[var(--particle)]" />
              </motion.button>
              <span className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                tap the box
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <h1 className="text-gradient font-display text-3xl leading-tight sm:text-5xl">
                Happy birthday week, {config.herName}.
              </h1>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                I couldn't wrap what I actually wanted to give you, so I built it instead. Three
                rooms. Tap the cards — they're hiding things.
              </p>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {notes.map((n, i) => {
                  const isOn = revealed.includes(i);
                  return (
                    <motion.button
                      key={n}
                      initial={{ opacity: 0, y: 26, rotate: i % 2 ? 2 : -2 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.18, duration: 0.7 }}
                      onClick={() =>
                        setRevealed((r) => {
                          if (r.includes(i)) return r;
                          const next = [...r, i];
                          if (next.length === notes.length) celebrate("small");
                          return next;
                        })
                      }
                      className="glass min-h-[9rem] rounded-3xl p-5 text-left"
                    >
                      <AnimatePresence mode="wait">
                        {isOn ? (
                          <motion.p
                            key="on"
                            initial={{ opacity: 0, filter: "blur(8px)" }}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            className="text-sm leading-relaxed text-foreground/90"
                          >
                            {n}
                          </motion.p>
                        ) : (
                          <motion.p
                            key="off"
                            exit={{ opacity: 0 }}
                            className="font-display text-sm text-muted-foreground"
                          >
                            something #{i + 1}
                            <span className="mt-2 block text-[10px] uppercase tracking-[0.25em]">
                              tap to read
                            </span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                onClick={() => navigate({ to: "/memories" })}
                className="btn-love group mt-14"
              >
                Take me to the memories
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </Stage>
  );
}