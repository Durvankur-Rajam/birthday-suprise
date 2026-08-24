import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { KeyRound } from "lucide-react";
import { AmbientBackground } from "./AmbientBackground";
import { config } from "@/config/experience";

/**
 * A soft password gate. Until she types the password, she sees nothing
 * of the story — no hearts, no music, no countdown. Just a door.
 */
export function PasswordGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!config.password) {
      setOpen(true);
    }
    setReady(true);
  }, []);

  if (!ready) return <div className="min-h-[100svh] bg-background" />;
  if (open) return <>{children}</>;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() === config.password) {
      setOpen(true);
    } else {
      setError(true);
      setValue("");
    }
  };

  return (
    <main className="relative min-h-[100svh] overflow-x-clip">
      <AmbientBackground density={10} />
      <section className="relative mx-auto flex min-h-[100svh] max-w-md flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full flex-col items-center"
        >
          <div className="glass grid h-20 w-20 place-items-center rounded-[1.75rem]">
            <KeyRound className="h-7 w-7 text-[var(--particle)]" />
          </div>

          <h1 className="text-gradient mt-8 font-display text-3xl leading-tight sm:text-4xl">
            {config.passwordPrompt.title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">{config.passwordPrompt.hint}</p>

          <form onSubmit={submit} className="mt-8 flex w-full flex-col items-center gap-4">
            <input
              type="password"
              inputMode="text"
              autoComplete="off"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError(false);
              }}
              placeholder="••••••••"
              aria-label="Password"
              className="glass w-full rounded-2xl px-5 py-3 text-center text-base tracking-[0.3em] text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-[var(--particle)]"
            />
            {error && (
              <p className="text-xs text-muted-foreground">
                Not quite. Think about us — try again.
              </p>
            )}
            <button type="submit" className="btn-love">
              Open it
            </button>
          </form>
        </motion.div>
      </section>
    </main>
  );
}