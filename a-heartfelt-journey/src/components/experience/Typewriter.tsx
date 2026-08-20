import { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number;
  startDelay?: number;
  onDone?: () => void;
  className?: string;
};

export function Typewriter({ text, speed = 55, startDelay = 0, onDone, className }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          clearInterval(interval);
          onDone?.();
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, startDelay]);

  return (
    <span className={className}>
      {text.slice(0, count)}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-[var(--particle)] align-middle h-[0.9em]" />
    </span>
  );
}
