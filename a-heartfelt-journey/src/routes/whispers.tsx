import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Stage } from "@/components/experience/Stage";
import { Locked } from "@/components/experience/Locked";
import { Confessions } from "@/components/experience/Confessions";
import { LoveMeter } from "@/components/experience/LoveMeter";
import { HiddenHeart } from "@/components/experience/HiddenHeart";

export const Route = createFileRoute("/whispers")({
  head: () => ({
    meta: [
      { title: "A few things I never told you" },
      { name: "description", content: "Five small confessions and one broken love meter." },
      { property: "og:title", content: "A few things I never told you" },
      { property: "og:description", content: "Five small confessions and one broken love meter." },
    ],
  }),
  component: WhispersRoom,
});

function WhispersRoom() {
  return (
    <Locked>
      <Whispers />
    </Locked>
  );
}

function Whispers() {
  const navigate = useNavigate();

  return (
    <Stage hearts density={14}>
      <section className="relative mx-auto max-w-2xl px-5 pb-24 pt-28 sm:px-8">
        <HiddenHeart
          id="meter"
          message="If you've found this many, you're exactly the kind of curious I fell for."
          className="left-4 top-28"
        />

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">room three</p>
          <h1 className="text-gradient mt-4 font-display text-3xl sm:text-5xl">
            A few things I never told you
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">Open them in any order. Take your time.</p>
        </motion.header>

        <div className="mt-12">
          <Confessions />
        </div>

        <div className="mt-16">
          <LoveMeter />
        </div>

        <div className="mt-16 text-center">
          <button onClick={() => navigate({ to: "/finale" })} className="btn-love group">
            One last thing
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </Stage>
  );
}