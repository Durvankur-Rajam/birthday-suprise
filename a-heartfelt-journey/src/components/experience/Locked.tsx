import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { Stage } from "@/components/experience/Stage";
import { Countdown } from "@/components/experience/Countdown";
import { config } from "@/config/experience";

const PEEK_KEY = "bd-peek";

/** true once the birthday has arrived (or the gate is turned off) */
export function isUnlockedNow() {
  if (!config.lockUntilBirthday) return true;
  return Date.now() >= new Date(config.birthday).getTime();
}

/**
 * Hydration-safe unlock check.
 * `ready` is false during SSR + first paint, so nothing flashes.
 * A `?peek=1` in the URL unlocks the site for you (stored locally),
 * `?peek=0` locks it again.
 */
export function useUnlocked() {
  const [state, setState] = useState({ ready: false, unlocked: false, peeking: false });

  useEffect(() => {
    const url = new URL(window.location.href);
    const peekParam = url.searchParams.get("peek");
    if (peekParam === "1") localStorage.setItem(PEEK_KEY, "1");
    if (peekParam === "0") localStorage.removeItem(PEEK_KEY);

    const peeking = localStorage.getItem(PEEK_KEY) === "1";
    const tick = () =>
      setState({ ready: true, unlocked: isUnlockedNow() || peeking, peeking });

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return state;
}

/** Wrap any room of the story — it stays sealed until the big day. */
export function Locked({ children }: { children: ReactNode }) {
  const { ready, unlocked } = useUnlocked();

  if (!ready) return <div className="min-h-[100svh]" />;
  if (unlocked) return <>{children}</>;

  return (
    <Stage hearts density={14} chrome={false}>
      <section className="relative mx-auto flex min-h-[100svh] max-w-2xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <div className="glass grid h-20 w-20 place-items-center rounded-[1.75rem]">
            <Lock className="h-7 w-7 text-[var(--particle)]" />
          </div>

          <h1 className="text-gradient mt-8 font-display text-3xl leading-tight sm:text-5xl">
            Not yet, {config.herName}.
          </h1>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            This whole thing unlocks itself on {config.dateLabel}. Nothing to click, nothing to
            guess just come back then and it'll be waiting for you.
          </p>

          <div className="mt-10">
            <Countdown />
          </div>

          <Link
            to="/"
            className="mt-10 text-[11px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-foreground"
          >
            back to the beginning
          </Link>
        </motion.div>
      </section>
    </Stage>
  );
}