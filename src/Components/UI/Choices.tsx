import { Fragment, type ReactNode } from "react";

interface ChoicesProps {
  /** Keeps these choices apart from any others on the page. */
  name: string;
  legend: ReactNode;
  items: { label: string; content: ReactNode }[];
  /** For longer labels: two rows on phones, one row from there on. */
  long?: boolean;
}

// Side by side, the labels draw one frame together.
const frame = {
  short:
    "flex-auto border-y py-1 first-of-type:rounded-l-control first-of-type:border-l first-of-type:pl-1 last-of-type:rounded-r-control last-of-type:border-r last-of-type:pr-1 sm:flex-1",
  long: "flex-[1_1_40%] rounded-control border p-1 sm:flex-1 sm:rounded-none sm:border-x-0 sm:px-0 sm:first-of-type:rounded-l-control sm:first-of-type:border-l sm:first-of-type:pl-1 sm:last-of-type:rounded-r-control sm:last-of-type:border-r sm:last-of-type:pr-1",
};

/** Shows one of several panels. CSS does the switching, so it works without JavaScript. */
const Choices = ({ name, legend, items, long = false }: ChoicesProps) => (
  <fieldset className={`choices min-w-0 ${long ? "gap-2 sm:gap-0" : ""}`}>
    <legend className="mb-5">{legend}</legend>
    {items.map(({ label, content }, index) => (
      <Fragment key={label}>
        <label className={`border-line bg-background/40 ${long ? frame.long : frame.short}`}>
          <span className="relative block">
            <input
              type="radio"
              name={name}
              defaultChecked={index === 0}
              className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-control"
            />
            <span className="pointer-events-none relative flex min-h-11 items-center justify-center rounded-[calc(var(--radius-control)-0.25rem)] px-1 text-center text-sm leading-tight font-bold text-muted transition-colors peer-checked:bg-primary peer-checked:text-ink peer-hover:text-text peer-checked:peer-hover:text-ink sm:px-2 sm:text-[0.95rem]">
              {label}
            </span>
          </span>
        </label>
        <div className="choice mt-4 sm:mt-5">{content}</div>
      </Fragment>
    ))}
  </fieldset>
);

export default Choices;
