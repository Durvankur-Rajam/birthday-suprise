import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { memories, type Memory } from "@/config/experience";

function MemoryCard({ memory, index, onOpen }: { memory: Memory; index: number; onOpen: () => void }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group glass mb-4 block w-full overflow-hidden rounded-3xl p-2 text-left"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={memory.src}
          alt={memory.caption}
          width={memory.width}
          height={memory.height}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full transition-all duration-[900ms] ease-out group-hover:scale-[1.05] ${
            loaded ? "blur-0 scale-100 opacity-100" : "scale-105 blur-xl opacity-60"
          }`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 bg-[linear-gradient(to_top,var(--card-veil),transparent)] p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-xs text-foreground/90">{memory.caption}</p>
        </div>
      </div>
      <p className="px-3 pb-2 pt-3 font-display text-sm text-foreground/85">{memory.whisper}</p>
    </motion.button>
  );
}

export function MemoryGallery() {
  const [open, setOpen] = useState<number | null>(null);

  const go = useCallback((dir: number) => {
    setOpen((i) => (i === null ? i : (i + dir + memories.length) % memories.length));
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const active = open === null ? null : memories[open];

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:break-inside-avoid">
        {memories.map((m, i) => (
          <MemoryCard key={m.id} memory={m} index={i} onOpen={() => setOpen(i)} />
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-[var(--overlay)] p-4 backdrop-blur-xl"
            onClick={() => setOpen(null)}
          >
            <motion.figure
              key={active.id}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="glass w-full max-w-3xl overflow-hidden rounded-3xl p-3"
            >
              <img
                src={active.src}
                alt={active.caption}
                width={active.width}
                height={active.height}
                className="max-h-[64svh] w-full rounded-2xl object-contain"
              />
              <figcaption className="px-2 pb-1 pt-4">
                <p className="font-display text-base text-foreground">{active.whisper}</p>
                <p className="mt-1 text-sm text-muted-foreground">{active.caption}</p>
              </figcaption>
            </motion.figure>

            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-3 sm:px-8">
              <button
                aria-label="Previous memory"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="glass pointer-events-auto grid h-11 w-11 place-items-center rounded-full text-foreground"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                aria-label="Next memory"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="glass pointer-events-auto grid h-11 w-11 place-items-center rounded-full text-foreground"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <button
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="glass absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
