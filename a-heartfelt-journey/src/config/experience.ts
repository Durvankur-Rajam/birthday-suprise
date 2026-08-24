/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE
 *  This is the only file you need to touch to personalize the site.
 * ─────────────────────────────────────────────────────────────
 */

import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";
import memory7 from "@/assets/memory-7.jpg";
import memory8 from "@/assets/memory-8.jpg";

export const config = {
  /** [HER NAME] */
  herName: "Addu",
  /** [YOUR NAME] */
  yourName: "Durvankur",

  /** [BIRTHDAY DATE] — YYYY-MM-DDTHH:mm:ss (local time) */
  birthday: "2026-09-01T00:00:00",

  /**
   * [LOCK] — when true, the whole surprise stays sealed until `birthday`.
   * Before then she only sees a countdown. Set to false to open it early.
   * You can preview it any time by adding `?peek=1` to the URL (`?peek=0` re-locks).
   */
  lockUntilBirthday: true,

  /** Shown on the final card + footer */
  dateLabel: "01 September 2026",

  /**
   * [PASSWORD] — she must type this before she sees anything at all.
   * Set to "" to remove the password screen entirely.
   */
  password: "03072026",
  
  passwordPrompt: {
    title: "One little password.",
    hint: "It's a date that means something to us. Numbers only, no spaces.",
  },

  /**
   * [SONG] — drop your mp3 at `public/music/our-song.mp3`
   * (or change this path). If the file is missing the player
   * politely says so instead of pretending to play.
   */
  song: {
    src: "/music/our-song.mp3",
    title: "Our Song",
    artist: "Replace me in src/config/experience.ts",
  },
};

/** Opening screen — one line at a time */
export const openingLines = [
  `Hey, ${config.herName}...`,
  "Today isn't just another day.",
  "I made a little something for you.",
  "Ready?",
];

/** [PHOTO] + [MESSAGE] — the scrapbook */
export type Memory = {
  id: string;
  src: string;
  width: number;
  height: number;
  whisper: string;
  caption: string;
};

export const memories: Memory[] = [
  {
    id: "m1",
    src: memory1,
    width: 800,
    height: 1000,
    whisper: "A moment I keep thinking about...",
    caption: "Two idiots one movie.",
  },
  {
    id: "m2",
    src: memory2,
    width: 1000,
    height: 700,
    whisper: "This one makes me smile every time.",
    caption: "Second movie ti pan direct Horror movie",
  },
  {
    id: "m3",
    src: memory3,
    width: 800,
    height: 800,
    whisper: "Good place",
    caption: "Good memory",
  },
  {
    id: "m4",
    src: memory4,
    width: 800,
    height: 1100,
    whisper: "The moment nothing else existed.",
    caption: "Best Walk",
  },
  {
    id: "m5",
    src: memory5,
    width: 1100,
    height: 700,
    whisper: "That smile😭",
    caption: "😭",
  },
  {
    id: "m6",
    src: memory6,
    width: 800,
    height: 950,
    whisper: "Chavin ha mii",
    caption: "My sweet dish 😋",
  },
  {
    id: "m7",
    src: memory7,
    width: 900,
    height: 900,
    whisper: "Hiiii",
    caption: "First Discord call",
  },
  {
    id: "m8",
    src: memory8,
    width: 1000,
    height: 750,
    whisper: "🤣🤣🤣🤣🤣",
    caption: "Hi movie half bagitli apan purne kadi bagaiche ahe?",
  },
];

/** "A few things I never told you..." */
export const confessions = [
  {
    title: "I love the way you...",
    body: "smile ",
  },
  {
    title: "One of my favourite memories...",
    body: "Holding hands for the first time",
  },
  {
    title: "Something you probably don't realise...",
    body: "If I don't get a single message from you. My whole day's mood changes to this -> 😔",
  },
  {
    title: "The moment I knew...",
    body: "Apna mall madhe hoto and tu 1500 ruppes dile for Girls sanitation without even thinking. I knew right then that you have a really good heart.",
  },
  {
    title: "A tiny thing about you that I adore...",
    body: "when you talk then keep talking. Best❤️",
  },
];

/** The final message */
export const finale = {
  pause: "And that's all I had planned...",
  twist: "...except there's one more thing.",
  letter: `You make ordinary days feel like something worth remembering. I don't know how you do it you just walk in and everything gets warmer.

Thank you for the patience, the terrible jokes, the boring conversations, and for letting me be entirely myself around you.
`,
};

/** Hidden things she can find. Order doesn't matter. */
export const secretIds = ["opening", "gift", "memories", "confession", "meter"] as const;