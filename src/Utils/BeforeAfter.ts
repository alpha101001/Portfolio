// What the hero slider says and how its intro moves. 0 is before his work, 1 is after.

interface Result {
  from?: string;
  value: string;
}

export interface Results {
  pages: Result;
  score: Result;
}

const number = (text = "") => Number.parseInt(text, 10);

/** The numbers to show. The page count follows the lights that are on. */
export const numbersAt = ({ pages, score }: Results, progress: number, lit: number) => {
  const from = number(score.from);
  return {
    pages: lit >= number(pages.value) ? pages.value : String(lit),
    score: String(Math.round(from + (number(score.value) - from) * progress)),
  };
};

/** Only the two ends are measured results, so in between this says how far along it is. */
export const describeAt = ({ pages, score }: Results, progress: number) => {
  if (progress <= 0) return `Before: ${pages.from} pages, Lighthouse score ${score.from}`;
  if (progress >= 1) return `After: ${pages.value} pages, Lighthouse score ${score.value}`;
  return `${Math.round(progress * 100)}% of the way from before to after`;
};

const REWIND_MS = 750;
const HOLD_MS = 500;
const PLAY_MS = 2400;

/** Moving content that lasts 5 seconds or more would need a pause button. */
export const INTRO_MS = REWIND_MS + HOLD_MS + PLAY_MS;

const ease = (part: number) => part * part * (3 - 2 * part);

export const introAt = (ms: number) => {
  if (ms < REWIND_MS) return 1 - ease(ms / REWIND_MS);
  if (ms < REWIND_MS + HOLD_MS) return 0;
  return ease(Math.min(1, (ms - REWIND_MS - HOLD_MS) / PLAY_MS));
};
