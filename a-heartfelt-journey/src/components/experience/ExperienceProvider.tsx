import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { config } from "@/config/experience";

type Theme = "dark" | "light";

type AudioState = {
  ready: boolean;
  missing: boolean;
  playing: boolean;
  progress: number;
  duration: number;
  volume: number;
};

type Ctx = {
  theme: Theme;
  toggleTheme: () => void;
  secrets: string[];
  findSecret: (id: string) => boolean;
  audio: AudioState;
  togglePlay: () => void;
  setVolume: (v: number) => void;
  seek: (v: number) => void;
};

const ExperienceContext = createContext<Ctx | null>(null);

const THEME_KEY = "bd-theme";
const SECRETS_KEY = "bd-secrets";

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [secrets, setSecrets] = useState<string[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audio, setAudio] = useState<AudioState>({
    ready: false,
    missing: false,
    playing: false,
    progress: 0,
    duration: 0,
    volume: 0.6,
  });

  // hydrate from storage after mount (avoids SSR mismatch)
  useEffect(() => {
    const t = localStorage.getItem(THEME_KEY) as Theme | null;
    if (t === "light" || t === "dark") setTheme(t);
    try {
      const s = JSON.parse(localStorage.getItem(SECRETS_KEY) ?? "[]");
      if (Array.isArray(s)) setSecrets(s);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("light", theme === "light");
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  const findSecret = useCallback((id: string) => {
    let isNew = false;
    setSecrets((prev) => {
      if (prev.includes(id)) return prev;
      isNew = true;
      const next = [...prev, id];
      localStorage.setItem(SECRETS_KEY, JSON.stringify(next));
      return next;
    });
    return isNew;
  }, []);

  // ── audio ────────────────────────────────────────────────
  useEffect(() => {
    const el = new Audio(config.song.src);
    el.loop = true;
    el.preload = "metadata";
    el.volume = 0.6;
    audioRef.current = el;

    const onMeta = () => setAudio((a) => ({ ...a, ready: true, duration: el.duration || 0 }));
    const onTime = () => setAudio((a) => ({ ...a, progress: el.currentTime }));
    const onErr = () => setAudio((a) => ({ ...a, missing: true, ready: false, playing: false }));
    const onPlay = () => setAudio((a) => ({ ...a, playing: true }));
    const onPause = () => setAudio((a) => ({ ...a, playing: false }));

    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("error", onErr);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);

    return () => {
      el.pause();
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("error", onErr);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      audioRef.current = null;
    };
  }, []);

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setAudio((a) => ({ ...a, missing: true })));
    } else {
      el.pause();
    }
  }, []);

  const setVolume = useCallback((v: number) => {
    const el = audioRef.current;
    if (el) el.volume = v;
    setAudio((a) => ({ ...a, volume: v }));
  }, []);

  const seek = useCallback((v: number) => {
    const el = audioRef.current;
    if (el && Number.isFinite(el.duration)) {
      el.currentTime = v;
      setAudio((a) => ({ ...a, progress: v }));
    }
  }, []);

  const value = useMemo(
    () => ({ theme, toggleTheme, secrets, findSecret, audio, togglePlay, setVolume, seek }),
    [theme, toggleTheme, secrets, findSecret, audio, togglePlay, setVolume, seek],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used inside ExperienceProvider");
  return ctx;
}
