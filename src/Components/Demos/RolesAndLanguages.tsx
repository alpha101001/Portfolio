"use client";

import { useId, useState } from "react";
import { FiEdit2, FiLock, FiTrash2, FiUserPlus } from "react-icons/fi";
import DemoFrame, { type DemoProps } from "./DemoFrame";

// Each action needs this role or a higher one: 0 is viewer, 1 is editor, 2 is admin.
const actions = [
  { id: "edit", icon: FiEdit2, needs: 1 },
  { id: "invite", icon: FiUserPlus, needs: 1 },
  { id: "remove", icon: FiTrash2, needs: 2 },
] as const;

type ActionId = (typeof actions)[number]["id"];

interface Copy {
  project: string;
  roles: string[];
  can: string[];
  actions: Record<ActionId, string>;
  needs: (role: string) => string;
  allowed: (action: string, role: string) => string;
}

const copy: Record<"en" | "bn", Copy> = {
  en: {
    project: "Weather API",
    roles: ["Viewer", "Editor", "Admin"],
    can: [
      "You can look, but not change anything.",
      "You can edit details and invite people.",
      "You can do everything, including deleting it.",
    ],
    actions: { edit: "Edit details", invite: "Invite a teammate", remove: "Delete project" },
    needs: (role) => `Needs the ${role} role`,
    allowed: (action, role) => `${action}: allowed for this ${role}`,
  },
  bn: {
    project: "আবহাওয়া এপিআই",
    roles: ["দর্শক", "সম্পাদক", "অ্যাডমিন"],
    can: [
      "আপনি দেখতে পারবেন, কিন্তু কিছু বদলাতে পারবেন না।",
      "আপনি বিবরণ সম্পাদনা করতে ও সহকর্মীদের আমন্ত্রণ জানাতে পারবেন।",
      "আপনি মুছে ফেলাসহ সবকিছু করতে পারবেন।",
    ],
    actions: {
      edit: "বিবরণ সম্পাদনা করুন",
      invite: "সহকর্মীকে আমন্ত্রণ জানান",
      remove: "প্রকল্প মুছে ফেলুন",
    },
    needs: (role) => `${role} হতে হবে`,
    allowed: (action, role) => `${action}: ${role} এটি করতে পারেন`,
  },
};

const languages = ["en", "bn"] as const;

interface SegmentsProps {
  label: string;
  options: { text: string; lang?: string }[];
  selected: number;
  onSelect: (index: number) => void;
}

/** Radio buttons drawn as one control, so arrow keys work without extra code. */
const Segments = ({ label, options, selected, onSelect }: SegmentsProps) => {
  const name = useId();

  return (
    <fieldset>
      <legend className="mb-2 text-sm text-subtle">{label}</legend>
      <div className="flex rounded-control border border-line bg-background/40 p-1">
        {options.map(({ text, lang }, index) => (
          <label key={text} className="relative flex-1">
            <input
              type="radio"
              name={name}
              checked={index === selected}
              onChange={() => onSelect(index)}
              className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-control"
            />
            <span
              lang={lang}
              className="pointer-events-none relative flex min-h-11 items-center justify-center rounded-[calc(var(--radius-control)-0.25rem)] px-3 text-[0.95rem] font-bold text-muted transition-colors peer-checked:bg-primary peer-checked:text-ink peer-hover:text-text peer-checked:peer-hover:text-ink"
            >
              {text}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

const RolesAndLanguages = ({ startOpen }: DemoProps) => {
  const [role, setRole] = useState(1);
  const [language, setLanguage] = useState<"en" | "bn">("en");
  const [tried, setTried] = useState<ActionId | null>(null);

  const text = copy[language];
  const action = actions.find(({ id }) => id === tried);
  let message = text.can[role];
  if (action) {
    message =
      role >= action.needs
        ? text.allowed(text.actions[action.id], text.roles[role])
        : `${text.actions[action.id]}: ${text.needs(text.roles[action.needs])}`;
  }

  return (
    <DemoFrame
      title="Try it: switch role and language"
      startOpen={startOpen}
      message={message}
      messageLang={language}
    >
      <div className="grid gap-4 @lg:grid-cols-[1.5fr_1fr]">
        <Segments
          label="Role"
          options={copy.en.roles.map((name) => ({ text: name }))}
          selected={role}
          onSelect={(index) => {
            setRole(index);
            setTried(null);
          }}
        />
        <Segments
          label="Language"
          options={[{ text: "English" }, { text: "বাংলা", lang: "bn" }]}
          selected={languages.indexOf(language)}
          onSelect={(index) => setLanguage(languages[index])}
        />
      </div>

      <div lang={language} className="rounded-card bg-background/70 p-4 sm:p-5">
        <p className="flex items-baseline justify-between gap-4">
          <span className="font-bold">{text.project}</span>
          <span className="text-sm text-primary">{text.roles[role]}</span>
        </p>
        <ul className="mt-3 grid gap-2">
          {actions.map(({ id, icon: Icon, needs }) => {
            const isAllowed = role >= needs;
            return (
              <li key={id}>
                {/* Locked actions can still be focused and pressed, so they can say what they need. */}
                <button
                  type="button"
                  aria-disabled={!isAllowed}
                  onClick={() => setTried(id)}
                  className="flex min-h-13 w-full items-center gap-4 rounded-control border border-line px-4 text-left font-bold transition-colors hover:border-line-strong aria-disabled:font-normal aria-disabled:text-subtle"
                >
                  <Icon aria-hidden="true" className={isAllowed ? "text-primary" : ""} />
                  <span className="flex flex-1 flex-wrap items-center justify-between gap-x-4 py-1.5 leading-snug">
                    {text.actions[id]}{" "}
                    {!isAllowed && (
                      <span className="flex items-center gap-2 text-sm">
                        <FiLock aria-hidden="true" />
                        {text.needs(text.roles[needs])}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </DemoFrame>
  );
};

export default RolesAndLanguages;
