import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Stage } from "@/components/experience/Stage";
import { Locked } from "@/components/experience/Locked";
import { MemoryGallery } from "@/components/experience/MemoryGallery";
import { HiddenHeart } from "@/components/experience/HiddenHeart";

export const Route = createFileRoute("/memories")({
  head: () => ({
    meta: [
      { title: "Things I kept" },
      { name: "description", content: "A scrapbook of moments, one tap at a time." },
      { property: "og:title", content: "Things I kept" },
      { property: "og:description", content: "A scrapbook of moments, one tap at a time." },
    ],
  }),
  component: MemoriesRoom,
});

function MemoriesRoom() {
  return (
    <Locked>
      <Memories />
    </Locked>
  );
}

function Memories() {
  const navigate = useNavigate();

  return (
    <Stage density={12}>
      <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-8">
        <HiddenHeart
          id="confession"
          message="This photo grid took three tries. Worth it."
          className="right-6 top-24"
        />

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">room two</p>
          <h1 className="text-gradient mt-4 font-display text-3xl sm:text-5xl">Things I kept</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Not a gallery. More like the inside of my head. Tap anything to sit with it a while.
          </p>
        </motion.header>

        <div className="mt-14">
          <MemoryGallery />
        </div>

        <div className="mt-16 text-center">
          <button onClick={() => navigate({ to: "/whispers" })} className="btn-love group">
            There's something I never told you
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </Stage>
  );
}