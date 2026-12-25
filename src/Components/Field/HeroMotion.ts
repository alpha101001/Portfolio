import { describeAt, INTRO_MS, introAt, numbersAt, type Results } from "@/Utils/BeforeAfter";
import { buildField, litCount } from "@/Utils/Field";
import { createFieldRenderer, type FieldRenderer } from "./FieldRenderer";

// Moves the hero: the intro, the slider, the tilt and the push into the screens on scroll.
// It draws only while something is changing, and never while the hero is off screen.

interface HeroElements {
  root: HTMLElement;
  canvas: HTMLCanvasElement;
  slider: HTMLInputElement;
  pages: HTMLElement;
  score: HTMLElement;
}

const PLAYED_KEY = "hero-intro-played";
const INTRO_DELAY_MS = 900;
// How quickly the scene follows, in milliseconds. Smaller is quicker.
const FOLLOW_HAND = 70;
const FOLLOW_BUTTON = 420;
const FOLLOW_VIEW = 140;

/** Storage can be blocked. Then the intro plays on every visit, which is fine. */
const hasPlayed = () => {
  try {
    return sessionStorage.getItem(PLAYED_KEY) !== null;
  } catch {
    return false;
  }
};

const rememberPlayed = () => {
  try {
    sessionStorage.setItem(PLAYED_KEY, "1");
  } catch {
    // Nothing to do.
  }
};

const whenIdle = (callback: () => void) => {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(callback, { timeout: 1500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(callback, 300);
  return () => clearTimeout(id);
};

export const startHero = (elements: HeroElements, results: Results) => {
  const { root, canvas, slider, pages, score } = elements;
  const listeners = new AbortController();
  const { signal } = listeners;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const field = buildField();

  const now = { progress: 1, tiltX: 0, tiltY: 0, dolly: 0 };
  const goal = { ...now };
  const pointer = { x: 9, y: 9 };

  let renderer: FieldRenderer | null = null;
  let isVisible = false;
  let frame = 0;
  let lastFrame = 0;
  let follow = FOLLOW_HAND;
  // While the visitor moves the slider, its handle is theirs.
  let isHandMoved = false;
  let isIntroWaiting = !hasPlayed();
  let introStart: number | null = null;
  let introTimer = 0;

  const write = () => {
    const numbers = numbersAt(results, now.progress, litCount(field, now.progress));
    root.style.setProperty("--progress", now.progress.toFixed(4));
    if (pages.textContent !== numbers.pages) pages.textContent = numbers.pages;
    if (score.textContent !== numbers.score) score.textContent = numbers.score;
    if (!isHandMoved) slider.value = String(now.progress * 100);
  };

  // Until this first runs, and if it never can, the still image stays in place.
  const draw = () => {
    if (renderer?.state !== "ready") return;
    renderer.render({ ...now, pointerX: pointer.x, pointerY: pointer.y });
    root.dataset.live = "";
  };

  const wake = () => {
    if (!frame && isVisible) frame = requestAnimationFrame(tick);
  };

  const tick = (time: number) => {
    frame = 0;
    const elapsed = lastFrame ? time - lastFrame : 16;
    let isMoving = false;

    if (introStart !== null) {
      const played = Math.max(0, time - introStart);
      now.progress = goal.progress = introAt(played);
      if (played >= INTRO_MS) introStart = null;
      isMoving = true;
    }

    for (const key of ["progress", "tiltX", "tiltY", "dolly"] as const) {
      const rest = goal[key] - now[key];
      if (Math.abs(rest) < 0.0005) {
        now[key] = goal[key];
      } else {
        now[key] += rest * (1 - Math.exp(-elapsed / (key === "progress" ? follow : FOLLOW_VIEW)));
        isMoving = true;
      }
    }

    write();
    draw();
    if (renderer?.state === "compiling") isMoving = true;

    lastFrame = isMoving ? time : 0;
    if (isMoving) wake();
  };

  const stopIntro = () => {
    isIntroWaiting = false;
    introStart = null;
    clearTimeout(introTimer);
  };

  const planIntro = () => {
    clearTimeout(introTimer);
    if (!isIntroWaiting || !isVisible || reducedMotion.matches) return;

    introTimer = window.setTimeout(() => {
      isIntroWaiting = false;
      isHandMoved = false;
      rememberPlayed();
      introStart = performance.now();
      wake();
    }, INTRO_DELAY_MS);
  };

  const moveTo = (progress: number) => {
    stopIntro();
    goal.progress = progress;
    if (reducedMotion.matches) now.progress = progress;
    slider.setAttribute("aria-valuetext", describeAt(results, progress));
    wake();
  };

  slider.addEventListener(
    "pointerdown",
    () => {
      stopIntro();
      isHandMoved = true;
    },
    { signal },
  );
  slider.addEventListener(
    "input",
    () => {
      isHandMoved = true;
      follow = FOLLOW_HAND;
      moveTo(slider.valueAsNumber / 100);
    },
    { signal },
  );

  root.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = 1 - ((event.clientY - box.top) / box.height) * 2;
      goal.tiltX = pointer.y * -0.08;
      goal.tiltY = pointer.x * 0.12;
      wake();
    },
    { signal },
  );
  root.addEventListener(
    "pointerleave",
    () => {
      pointer.x = pointer.y = 9;
      goal.tiltX = goal.tiltY = 0;
      wake();
    },
    { signal },
  );

  window.addEventListener(
    "scroll",
    () => {
      goal.dolly = reducedMotion.matches ? 0 : Math.min(1, window.scrollY / root.offsetHeight);
      wake();
    },
    { passive: true, signal },
  );

  const setUp = () => {
    renderer = createFieldRenderer(canvas, field);
    renderer?.resize();
    wake();
  };
  // The still image takes over while the browser has no graphics context to give.
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      renderer = null;
      delete root.dataset.live;
    },
    { signal },
  );
  canvas.addEventListener("webglcontextrestored", setUp, { signal });

  const visibility = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible) wake();
    planIntro();
  });
  // Resizing clears the canvas, so draw again before the browser shows it.
  const size = new ResizeObserver(() => {
    renderer?.resize();
    draw();
  });

  const cancelSetUp = whenIdle(() => {
    setUp();
    visibility.observe(root);
    size.observe(canvas);
  });

  return {
    /** For the Before and After buttons. */
    goTo: (progress: number) => {
      isHandMoved = false;
      follow = FOLLOW_BUTTON;
      moveTo(progress);
    },
    stop: () => {
      listeners.abort();
      cancelSetUp();
      clearTimeout(introTimer);
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      renderer?.dispose();
    },
  };
};
