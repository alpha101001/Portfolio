"use client";

import { type ReactNode, useEffect, useRef } from "react";
import type { Metric } from "@/Data/Constant";
import { describeAt } from "@/Utils/BeforeAfter";
import { startHero } from "./HeroMotion";

interface HeroFieldProps {
  pages: Metric;
  score: Metric;
  company: string;
  /** Shown until the moving scene is ready, and instead of it where there is no WebGL. */
  still: ReactNode;
  children: ReactNode;
}

const numberClass = "type-wide block text-[clamp(2.2rem,4.4vw,3.75rem)] leading-none tabular-nums text-(--glow)";
const endClass =
  "min-h-11 rounded-control px-2 font-bold text-muted transition-colors hover:text-primary";

const HeroField = ({ pages, score, company, still, children }: HeroFieldProps) => {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const pagesNumber = useRef<HTMLSpanElement>(null);
  const scoreNumber = useRef<HTMLSpanElement>(null);
  const hero = useRef<ReturnType<typeof startHero>>(null);

  useEffect(() => {
    if (!root.current || !canvas.current || !slider.current) return;
    if (!pagesNumber.current || !scoreNumber.current) return;

    hero.current = startHero(
      {
        root: root.current,
        canvas: canvas.current,
        slider: slider.current,
        pages: pagesNumber.current,
        score: scoreNumber.current,
      },
      { pages, score },
    );
    return () => hero.current?.stop();
  }, [pages, score]);

  return (
    <div ref={root} className="hero-field">
      <div className="hero-scene" aria-hidden="true">
        {still}
        <canvas ref={canvas} />
      </div>

      <div className="hero-copy">{children}</div>

      <div className="hero-dial">
        <p>
          <span ref={pagesNumber} className={numberClass}>
            {pages.value}
          </span>{" "}
          <span className="mt-2 block text-[0.95rem] leading-snug text-muted">
            pages search engines can find, up from {pages.from}
          </span>
        </p>

        <div className="needs-script order-last col-span-2 lg:order-none lg:col-span-1">
          <div className="flex justify-between">
            <button type="button" className={`${endClass} -ml-2`} onClick={() => hero.current?.goTo(0)}>
              Before
            </button>
            <button type="button" className={`${endClass} -mr-2`} onClick={() => hero.current?.goTo(1)}>
              After
            </button>
          </div>
          <input
            ref={slider}
            type="range"
            min={0}
            max={100}
            step={1}
            defaultValue={100}
            aria-label={`${company} before and after my work`}
            aria-valuetext={describeAt({ pages, score }, 1)}
            className="before-after"
          />
          <p className="mt-1 text-sm text-subtle lg:text-center">
            {company}, before and after my work. Each light is a page search engines can find.
          </p>
        </div>

        <p>
          <span ref={scoreNumber} className={numberClass}>
            {score.value}
          </span>{" "}
          <span className="mt-2 block text-[0.95rem] leading-snug text-muted">
            {score.label}, up from {score.from}
          </span>
        </p>
      </div>
    </div>
  );
};

export default HeroField;
