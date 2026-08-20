import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, Volume2, X } from "lucide-react";
import { useExperience } from "./ExperienceProvider";
import { config } from "@/config/experience";

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export function MusicPlayer() {
  const { audio, togglePlay, setVolume, seek } = useExperience();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, width: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, width: "min(19rem, 62vw)", filter: "blur(0px)" }}
            exit={{ opacity: 0, width: 0, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="glass overflow-hidden rounded-2xl"
          >
            <div className="w-[min(19rem,62vw)] p-3">
              {audio.missing ? (
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  No song yet — drop an mp3 at{" "}
                  <span className="text-foreground">public{config.song.src}</span> and it plays
                  here.
                </p>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-foreground">
                        {config.song.title}
                      </p>
                      <p className="truncate text-[10px] text-muted-foreground">
                        {config.song.artist}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
                      {fmt(audio.progress)} / {fmt(audio.duration)}
                    </span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={audio.duration || 0}
                    step={0.1}
                    value={audio.progress}
                    onChange={(e) => seek(Number(e.target.value))}
                    aria-label="Seek"
                    className="range mt-3 w-full"
                  />

                  <div className="mt-2 flex items-center gap-2">
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={audio.volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      aria-label="Volume"
                      className="range w-full"
                    />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => (audio.missing ? setOpen((o) => !o) : togglePlay())}
        aria-label={audio.playing ? "Pause music" : "Play music"}
        className="glass relative grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:text-foreground"
      >
        {audio.playing && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--particle)] opacity-20" />
        )}
        {audio.missing ? (
          <Music2 className="h-4 w-4" />
        ) : audio.playing ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4" />
        )}
      </button>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Hide player" : "Show player"}
        className="glass grid h-10 w-10 place-items-center rounded-full text-foreground/70 transition-colors hover:text-foreground"
      >
        {open ? <X className="h-4 w-4" /> : <Music2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
