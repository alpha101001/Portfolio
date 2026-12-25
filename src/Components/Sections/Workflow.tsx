import { buildDay, type CaughtMistake, workflow, type WorkflowStep } from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import { formatTime, minutesBetween, positionInDay } from "@/Utils/Workflow";
import Choices from "../UI/Choices";
import { ArrowRight, buttonClass, Section } from "../UI/Primitives";
import WorkflowLine from "../WorkflowLine";

const stepAt = (name: string) => workflow.steps.findIndex((step) => step.name === name);
const BUILD = stepAt("Build");

/** On phones the link is only its arrow, which keeps the six steps on one screen. */
const Step = ({ step, number }: { step: WorkflowStep; number: number }) => (
  <li className="group relative grid grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] gap-x-2 border-t border-line py-3.5 md:block md:py-6">
    <span aria-hidden="true" className="type-wide text-2xl leading-tight text-primary md:text-4xl">
      {number}
    </span>
    <div className="md:mt-3">
      <h3 className="type-title text-lg leading-snug">{step.title}</h3>
      <p className="mt-1 leading-snug text-muted md:mt-1.5 md:leading-normal">{step.detail}</p>
    </div>
    {step.proof.url ? (
      <a
        href={step.proof.url}
        className="flex items-center justify-end font-bold text-primary underline-offset-4 group-hover:underline after:absolute after:inset-0 md:mt-1 md:min-h-11 md:w-fit md:gap-2"
      >
        <span className="max-md:sr-only">{step.proof.label}</span>
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </a>
    ) : (
      <p className="col-start-2 mt-1.5 flex items-center gap-2.5 font-semibold md:mt-1 md:min-h-11">
        <span aria-hidden="true" className="light" />
        {step.proof.label}
      </p>
    )}
  </li>
);

/** The six steps in a line, with the way back from the one that caught the mistake. */
const Line = ({ gate }: { gate: number }) => {
  const count = workflow.steps.length;
  const from = gate + 0.5;
  const to = BUILD + 0.5;

  return (
    <div aria-hidden="true" data-gate={gate} data-back={BUILD} className="workflow-line">
      {gate !== BUILD && (
        <svg viewBox={`0 0 ${count} 1`} preserveAspectRatio="none">
          <path d={`M${from} 1C${from} -0.3 ${to} -0.3 ${to} 1`} />
        </svg>
      )}
      {workflow.steps.map(({ name }, i) => (
        <span key={name} className={i === gate ? "is-gate" : undefined}>
          <span data-mark />
          {name}
        </span>
      ))}
      <span data-light />
    </div>
  );
};

const Caught = ({ caught }: { caught: CaughtMistake }) => {
  const facts = [
    { label: "The AI", value: caught.mistake },
    { label: `Stopped at step ${stepAt(caught.step) + 1}, ${caught.step}`, value: caught.by },
    { label: "Now", value: caught.now },
  ];

  return (
    <>
      <Line gate={stepAt(caught.step)} />
      <dl className="mt-6 grid gap-x-6 gap-y-3.5 sm:grid-cols-3">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-subtle">{label}</dt>
            <dd className="mt-0.5 leading-snug font-semibold text-soft">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
};

const place = (time: string) => `${positionInDay(time, buildDay.opens, buildDay.closes)}%`;
const hours = ["15:00", "16:00", "17:00", "18:00"];

const Day = () => (
  <div className="panel rounded-panel p-5 sm:p-7">
    <p className="type-title text-lg leading-snug">One real afternoon</p>
    <p className="mt-2 text-muted">25 December 2026. Each light is a version saved in Git.</p>
    <div aria-hidden="true" className="build-day">
      <span
        style={{
          left: place(buildDay.designAgreed),
          right: `calc(100% - ${place(buildDay.firstBuild)})`,
        }}
      />
      {buildDay.commits.map((time) => (
        <i key={time} style={{ left: place(time) }} />
      ))}
      {hours.map((time) => (
        <b key={time} style={{ left: place(time) }}>
          {formatTime(time)}
        </b>
      ))}
    </div>
    <ol className="mt-5 grid gap-2">
      {buildDay.moments.map(({ time, text }) => (
        <li key={time} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3 leading-snug">
          <span className="text-muted tabular-nums">{formatTime(time)}</span>
          <span className="font-semibold">{text}</span>
        </li>
      ))}
    </ol>
    <a
      href={buildDay.history}
      className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
    >
      See every version on GitHub
      <ArrowRight className="size-4" />
    </a>
  </div>
);

const rowClass =
  "grid gap-6 border-t border-line pt-8 md:gap-8 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16";
const headingClass = "type-wide text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.14]";

const Workflow = () => (
  <Section
    id="Workflow"
    title="How I keep AI on track"
    description="AI is fast, but it guesses. So each step has to pass before the next one starts. I built this website the same way, and you can check every step."
  >
    <ol className="grid md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
      {workflow.steps.map((step, index) => (
        <Step key={step.name} step={step} number={index + 1} />
      ))}
    </ol>

    <div className={`${rowClass} mt-8 md:mt-10`}>
      <div className="lg:py-3">
        <h3 className={headingClass}>What it caught on this website</h3>
        <p className="mt-4 text-soft">
          AI still makes mistakes. These four are real, and none of them made it to you. Pick one to
          see where it was stopped.
        </p>
      </div>
      <WorkflowLine>
        <div className="panel rounded-panel p-5 sm:p-7">
          <Choices
            name="caught"
            long
            legend={<span className="type-title block text-lg leading-snug">Pick a mistake</span>}
            items={workflow.caught.map((caught) => ({
              label: caught.label,
              content: <Caught caught={caught} />,
            }))}
          />
        </div>
      </WorkflowLine>
    </div>

    <div className={`${rowClass} mt-8 md:mt-14`}>
      <div className="flex flex-col items-start lg:py-3">
        <h3 className={headingClass}>A website in a day</h3>
        <p className="mt-4 text-soft">
          With this workflow I can take a website from an agreed design to a tested build in one
          day. The first complete build of this one took{" "}
          {minutesBetween(buildDay.designAgreed, buildDay.firstBuild)} minutes.
        </p>
        <a href={withBasePath("/#Contact")} className={`${buttonClass("secondary")} mt-6`}>
          Ask about a website
        </a>
      </div>
      <Day />
    </div>
  </Section>
);

export default Workflow;
