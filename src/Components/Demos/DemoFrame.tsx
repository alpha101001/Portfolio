"use client";

import { type ReactNode, useId, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export interface DemoProps {
  /** On phones a demo starts as one row, unless this is set. */
  startOpen?: boolean;
}

interface DemoFrameProps extends DemoProps {
  title: string;
  /** A control for the whole demo, shown beside the title. */
  action?: ReactNode;
  /** What just happened. Screen readers announce each change. */
  message: string;
  /** Language of the message, when it is not English. */
  messageLang?: string;
  children: ReactNode;
}

/** The screen every demo runs on. */
const DemoFrame = ({
  title,
  action,
  message,
  messageLang,
  startOpen = false,
  children,
}: DemoFrameProps) => {
  const [isOpen, setIsOpen] = useState(startOpen);
  const id = useId();
  const whenOpen = isOpen ? "" : "max-md:hidden";

  return (
    <div
      role="group"
      aria-labelledby={`${id}-title`}
      className="needs-script panel relative flex flex-col gap-5 rounded-panel p-5 sm:p-7"
    >
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p id={`${id}-title`} className="type-title flex-1 text-lg leading-snug">
          {title}
        </p>
        {!startOpen && (
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={`${id}-body`}
            aria-label={isOpen ? "Close the demo" : "Open the demo"}
            onClick={() => setIsOpen(!isOpen)}
            className={`flex size-11 items-center justify-center rounded-control text-2xl text-primary md:hidden ${
              isOpen ? "" : "after:absolute after:inset-0 after:rounded-panel"
            }`}
          >
            <FiChevronDown
              aria-hidden="true"
              className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </button>
        )}
        {action && <div className={`max-md:w-full ${whenOpen}`}>{action}</div>}
      </div>
      <div id={`${id}-body`} className={`@container flex flex-1 flex-col gap-5 ${whenOpen}`}>
        {children}
        <div className="mt-auto flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm">
          <p role="status" lang={messageLang} className="text-soft">
            {message}
          </p>
          <p className="text-subtle">Made-up data</p>
        </div>
      </div>
    </div>
  );
};

export default DemoFrame;
