import Image from "next/image";
import {
  buildDay,
  type CaughtMistake,
  workflow,
  type WorkflowProject,
  type WorkflowStep,
} from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import { formatTime, minutesBetween } from "@/Utils/Workflow";
import RealScreens from "../RealScreens";
import Choices from "../UI/Choices";
import { buttonClass, Section } from "../UI/Primitives";
import WorkflowLine from "../WorkflowLine";

const stepAt = (name: string) => workflow.steps.findIndex((step) => step.name === name);
const BUILD = stepAt("Build");

/** The app's own icon, with its name beside it. */
const ProjectName = ({ project }: { project: WorkflowProject }) => (
  <span className="flex items-center gap-2 text-sm text-muted">
    <Image src={project.image} alt="" width={24} height={24} className="size-6 rounded-md" />
    {project.name}
  </span>
);

/** Steps side by side share their rows, so the project names line up. */
const Step = ({ step, number }: { step: WorkflowStep; number: number }) => (
  <li className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2 border-t border-line py-4 md:row-span-3 md:grid-cols-1 md:grid-rows-subgrid md:py-6">
    <span aria-hidden="true" className="type-wide text-2xl leading-tight text-primary md:text-4xl">
      {number}
    </span>
    <div className="md:mt-3">
      <h3 className="type-title text-lg leading-snug">{step.title}</h3>
      <p className="mt-1 leading-snug text-muted md:mt-1.5 md:leading-normal">{step.detail}</p>
    </div>
    <div className="mt-3 max-md:col-start-2 md:mt-4">
      <ProjectName project={step.proof.project} />
      <p className="mt-1 leading-snug font-semibold">{step.proof.fact}</p>
    </div>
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
      <ProjectName project={caught.project} />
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

const MyPart = () => (
  <>
    <h4 className="type-title mt-7 text-lg leading-snug">My part that day</h4>
    <ol className="mt-3 grid gap-2.5">
      {buildDay.myPart.map(({ time, text }) => (
        <li key={time} className="grid grid-cols-[5.25rem_minmax(0,1fr)] gap-3 leading-snug">
          <span className="text-muted tabular-nums">{formatTime(time)}</span>
          <span className="font-semibold">{text}</span>
        </li>
      ))}
    </ol>
  </>
);

const columnsClass = "grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16";
const headingClass = "type-wide text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.14]";

const Workflow = () => (
  <Section
    id="Workflow"
    title="How I keep AI on track"
    description="AI is fast, but it guesses. So each step has to pass before the next one starts. This is how I build Start-Known and Alpha Dev Pro."
  >
    <ol className="grid md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
      {workflow.steps.map((step, index) => (
        <Step key={step.name} step={step} number={index + 1} />
      ))}
    </ol>

    <div className="mt-8 border-t border-line pt-8 md:mt-10 md:pt-14">
      <div className={columnsClass}>
        <h3 className={headingClass}>What it caught</h3>
        <p className="text-soft">
          AI still makes mistakes. These four are from the same two projects, and none of them
          reached a release. Pick one to see where it was stopped.
        </p>
      </div>
      <WorkflowLine>
        <div className="panel mt-6 rounded-panel p-5 sm:p-7 md:mt-8">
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

    <div className={`${columnsClass} mt-8 border-t border-line pt-8 max-lg:gap-8 md:mt-14 md:pt-14`}>
      <div className="flex flex-col items-start lg:py-3">
        <h3 className={headingClass}>A website in a day</h3>
        <p className="mt-4 text-soft">
          With this workflow I can take a website from an agreed plan to a tested build in one day.
          On {buildDay.date} the Start-Known website got a new design, a new logo and Google
          sign-in. The design took {minutesBetween(buildDay.asked, buildDay.designed)} minutes, from
          my request to passing tests.
        </p>
        <MyPart />
        <a href={withBasePath("/#Contact")} className={`${buttonClass("secondary")} mt-8`}>
          Ask about a website
        </a>
      </div>
      <RealScreens
        slug="website-day"
        title="The same website, four times that day"
        intro="Real pictures of the versions I saved. The website isn't public yet."
        items={buildDay.versions.map(({ time, ...version }) => ({
          ...version,
          kind: formatTime(time),
        }))}
      />
    </div>
  </Section>
);

export default Workflow;
