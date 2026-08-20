import confetti from "canvas-confetti";

const ROSE = ["#f7c8d8", "#e0a3b8", "#c98a9b", "#f3d5a6", "#b07d92", "#ffffff"];

/** A short, tasteful burst. Use it as a reward, not as decoration. */
export function celebrate(intensity: "small" | "big" = "small") {
  if (typeof window === "undefined") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  if (intensity === "small") {
    confetti({
      particleCount: 45,
      spread: 62,
      startVelocity: 32,
      scalar: 0.85,
      ticks: 140,
      origin: { y: 0.62 },
      colors: ROSE,
      disableForReducedMotion: true,
    });
    return;
  }

  const end = Date.now() + 900;
  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.7 },
      colors: ROSE,
      scalar: 0.9,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.7 },
      colors: ROSE,
      scalar: 0.9,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}
