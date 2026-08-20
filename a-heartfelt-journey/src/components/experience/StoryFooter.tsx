import { config } from "@/config/experience";

export function StoryFooter({ note }: { note?: string }) {
  return (
    <footer className="relative z-10 px-6 pb-10 pt-16 text-center">
      <p className="font-hand text-2xl text-foreground/85">— {config.yourName}</p>
      <p className="mt-1 text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
        {config.dateLabel}
      </p>
      {note && <p className="mx-auto mt-3 max-w-xs text-xs text-muted-foreground">{note}</p>}
    </footer>
  );
}
