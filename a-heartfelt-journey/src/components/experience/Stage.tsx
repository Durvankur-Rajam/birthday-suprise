import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AmbientBackground } from "./AmbientBackground";
import { MusicPlayer } from "./MusicPlayer";
import { ThemeToggle } from "./ThemeToggle";
import { useExperience } from "./ExperienceProvider";
import { secretIds } from "@/config/experience";

type Props = {
  children: ReactNode;
  hearts?: boolean;
  density?: number;
  className?: string;
  /** show the top bar (secrets counter, music, theme). Off while locked. */
  chrome?: boolean;
};

export function Stage({ children, hearts, density, className, chrome = true }: Props) {
  const { secrets } = useExperience();

  return (
    <motion.main
      initial={{ opacity: 0, filter: "blur(14px)", scale: 1.02 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`relative min-h-[100svh] overflow-x-clip ${className ?? ""}`}
    >
      <AmbientBackground hearts={hearts} density={density} />

      {chrome && (
        <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="glass flex items-center gap-2 rounded-full px-3 py-2 text-[11px] text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-[var(--particle)]" />
            <span className="tabular-nums">
              {secrets.length}/{secretIds.length} found
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MusicPlayer />
            <ThemeToggle />
          </div>
        </header>
      )}

      {children}
    </motion.main>
  );
}