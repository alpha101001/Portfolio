"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

const labels = { idle: "Copy", copied: "Copied", failed: "Can't copy" };

/** For visitors whose browser has no email app set up, where a mailto link does nothing. */
const CopyEmail = ({ email }: { email: string }) => {
  const [state, setState] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="needs-script relative flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control border border-line-strong text-[0.95rem] sm:min-w-28 sm:px-4 font-bold transition-colors hover:border-primary hover:text-primary"
    >
      {state === "copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span aria-live="polite" className="max-sm:sr-only">
        {labels[state]}
      </span>
      <span className="sr-only"> email address</span>
    </button>
  );
};

export default CopyEmail;
