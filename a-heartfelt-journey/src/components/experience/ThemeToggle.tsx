import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useExperience } from "./ExperienceProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useExperience();
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
      className="glass grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:text-foreground"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="grid place-items-center"
      >
        {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </motion.span>
    </button>
  );
}
