"use client";

import type { ChangeEvent, ReactNode } from "react";
import { journey, type StepState } from "@/Utils/Workflow";

const colors: Record<StepState, Keyframe> = {
  on: { background: "var(--color-primary)", boxShadow: "0 0 1.1rem rgb(255 176 114 / 0.45)" },
  off: { background: "var(--color-background)", boxShadow: "inset 0 0 0 1.5px var(--color-line-strong)" },
  stopped: { background: "var(--color-before)", boxShadow: "0 0 1.4rem rgb(255 107 98 / 0.6)" },
};

/** Sends the light along one line: to the step that caught the mistake, back, then to the end. */
const travel = (line: HTMLElement) => {
  for (const animation of line.getAnimations({ subtree: true })) animation.cancel();

  const marks = [...line.querySelectorAll<HTMLElement>("[data-mark]")];
  const light = line.querySelector<HTMLElement>("[data-light]");
  const gate = Number(line.dataset.gate);
  const backTo = Number(line.dataset.back);
  const { legs, changes, total } = journey({ gate, backTo, steps: marks.length });
  const at = (step: number, lift = 0) =>
    `translate(${((step + 0.5) / marks.length) * 100}cqw, ${-lift}rem)`;

  const stops = legs.flatMap(({ from, to, start, end }): Keyframe[] => {
    const goesBack = to < from;
    return [
      { offset: start / total, transform: at(from), opacity: 1, easing: goesBack ? "ease-out" : "linear" },
      // The way back goes over the top of the line.
      ...(goesBack
        ? [{ offset: (start + end) / 2 / total, transform: at((from + to) / 2, 1.5), opacity: 1, easing: "ease-in" }]
        : []),
      { offset: end / total, transform: at(to), opacity: 1 },
    ];
  });
  light?.animate(stops, { duration: total });

  marks.forEach((mark, step) => {
    let shown = colors.off;
    const frames = changes[step].flatMap(({ time, state }): Keyframe[] => {
      const offset = Math.min(1, time / total);
      const change = [
        { ...shown, offset },
        { ...colors[state], offset },
      ];
      shown = colors[state];
      return change;
    });
    mark.animate([{ ...colors.off, offset: 0 }, ...frames, { ...shown, offset: 1 }], { duration: total });
  });
};

/** Plays the light when a visitor picks a mistake. Everything it shows is there without it. */
const WorkflowLine = ({ children }: { children: ReactNode }) => {
  const play = (event: ChangeEvent<HTMLDivElement>) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const line = event.target.closest("label")?.nextElementSibling?.querySelector<HTMLElement>("[data-gate]");
    if (line) travel(line);
  };

  return <div onChange={play}>{children}</div>;
};

export default WorkflowLine;
