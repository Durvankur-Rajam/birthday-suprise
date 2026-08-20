import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useExperience } from "./ExperienceProvider";
import { celebrate } from "@/lib/celebrate";

type Props = {
  id: string;
  message: string;
  className?: string;
};

/** A barely-there heart. If she finds it, she gets a secret line. */
export function HiddenHeart({ id, message, className }: Props) {
  const { findSecret, secrets } = useExperience();
  const [open, setOpen] = useState(false);
  const found = secrets.includes(id);

  return (
    <div className={`absolute z-30 ${className ?? ""}`}>
      <button
        aria-label="Something hidden"
        onClick={() => {
          if (findSecret(id)) celebrate("small");
          setOpen((o) => !o);
        }}
        className="group grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 hover:scale-125 active:scale-95"
      >
        <Heart
          className={`h-4 w-4 transition-all duration-500 ${
            found
              ? "fill-[var(--particle)] text-[var(--particle)] opacity-90"
              : "text-[var(--particle)] opacity-20 group-hover:opacity-80"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 6, filter: "blur(6px)" }}
            className="glass absolute left-1/2 top-10 w-56 -translate-x-1/2 rounded-2xl p-3 text-center text-xs leading-relaxed text-foreground/90"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
