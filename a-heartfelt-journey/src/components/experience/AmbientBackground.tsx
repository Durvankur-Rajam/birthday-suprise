import { useMemo } from "react";
import { motion } from "framer-motion";

type Props = { density?: number | undefined; hearts?: boolean | undefined };

/**
 * Cheap, GPU-friendly ambient layer: two drifting gradient orbs +
 * a handful of CSS particles. No canvas loop, no per-frame React work.
 */
export function AmbientBackground({ density = 18, hearts = false }: Props) {
  const particles = useMemo(
    () =>
      Array.from({ length: density }, (_, i) => ({
        id: i,
        left: (i * 37.5) % 100,
        top: (i * 61.3) % 100,
        size: 1.5 + ((i * 7) % 4),
        delay: (i % 9) * 0.7,
        duration: 9 + ((i * 3) % 8),
      })),
    [density],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[image:var(--gradient-stage)]" />

      <motion.div
        className="absolute -left-[20%] top-[-15%] h-[70vmax] w-[70vmax] rounded-full opacity-[var(--orb-opacity)] blur-[90px]"
        style={{ background: "var(--orb-a)" }}
        animate={{ x: [0, 60, -20, 0], y: [0, 40, 10, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[15%] bottom-[-25%] h-[60vmax] w-[60vmax] rounded-full opacity-[var(--orb-opacity)] blur-[100px]"
        style={{ background: "var(--orb-b)" }}
        animate={{ x: [0, -50, 20, 0], y: [0, -30, -10, 0] }}
        transition={{ duration: 42, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-[var(--particle)] animate-drift"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {hearts && (
        <div className="absolute inset-0">
          {particles.slice(0, 7).map((p) => (
            <span
              key={`h-${p.id}`}
              className="absolute text-[var(--particle)] animate-rise"
              style={{
                left: `${(p.left * 1.3) % 96}%`,
                bottom: "-6%",
                fontSize: 10 + (p.id % 3) * 5,
                animationDelay: `${p.delay * 1.4}s`,
                animationDuration: `${p.duration + 8}s`,
              }}
            >
              ♥
            </span>
          ))}
        </div>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--vignette)_100%)]" />
    </div>
  );
}
