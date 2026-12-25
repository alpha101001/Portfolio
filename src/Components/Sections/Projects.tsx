import { FiChevronDown } from "react-icons/fi";
import { type CaseStudy, caseStudies, coursework, type Project, projects } from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import RealScreens from "../RealScreens";
import {
  ArrowRight,
  LogoTile,
  MetricValue,
  PrivateMark,
  Section,
  sharedPart,
  TagList,
} from "../UI/Primitives";

const WorkList = ({ work }: { work: string[] }) => (
  <ul role="list" className="list-lights gap-3.5 text-soft">
    {work.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

/** For products behind a login. */
const WorkDone = ({ work }: { work: string[] }) => (
  <div className="panel flex flex-col gap-5 rounded-panel p-7">
    <h4 className="type-title text-lg leading-snug">What I did</h4>
    <WorkList work={work} />
    <p className="mt-auto text-sm text-subtle">
      This product is behind a login, so there&apos;s no picture of it here.
    </p>
  </div>
);

const Study = ({ study }: { study: CaseStudy }) => (
  <article className="grid gap-6 border-t border-line py-8 md:gap-8 md:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
    <div className="group relative flex flex-col items-start gap-3.5 md:gap-4 lg:py-3">
      <div className="flex items-center gap-4">
        <span style={sharedPart("logo", study.slug)}>
          <LogoTile src={study.image} />
        </span>
        <p className="font-semibold text-muted">{study.company}</p>
        {!study.website && <PrivateMark />}
      </div>
      <h3
        className="type-wide text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.14]"
        style={sharedPart("title", study.slug)}
      >
        {/* The link covers the whole text column, but not the panel beside it. */}
        <a
          href={withBasePath(`/work/${study.slug}/`)}
          className="transition-colors group-hover:text-primary after:absolute after:-inset-3 after:rounded-card"
        >
          {study.title}
        </a>
      </h3>
      <p className="text-soft">{study.summary}</p>
      {study.metrics.length > 0 && (
        <ul aria-label="Results" className="flex flex-wrap gap-x-8 gap-y-3 lg:my-2 lg:flex-col lg:gap-y-5">
          {study.metrics.map((metric) => (
            <li key={metric.label}>
              <MetricValue metric={metric} className="text-2xl md:text-3xl lg:text-5xl" />
              <span className="block text-sm text-muted lg:mt-1 lg:text-base">{metric.label}</span>
            </li>
          ))}
        </ul>
      )}
      {/* Beside the screens there is room for the work, unless results already fill it. */}
      {study.screens && study.metrics.length === 0 && (
        <div className="my-1 max-lg:hidden">
          <WorkList work={study.work.slice(0, 3)} />
        </div>
      )}
      <div className="max-sm:hidden">
        <TagList label={`Built with, ${study.company}`} tags={study.tags} />
      </div>
      <p
        aria-hidden="true"
        className="mt-auto flex items-center gap-2 font-bold text-primary md:pt-2"
      >
        Read the case study
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </p>
    </div>
    {/* Phones leave the list of work out, because the case study has the same one. */}
    <div
      className={`*:h-full ${study.screens ? "" : "max-md:hidden"}`}
      style={sharedPart("panel", study.slug)}
    >
      {study.screens ? (
        <RealScreens slug={study.slug} {...study.screens} />
      ) : (
        <WorkDone work={study.work} />
      )}
    </div>
  </article>
);

const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="flex min-h-11 items-center gap-1">
    {project.links.length === 0 && <PrivateMark />}
    {project.links.map((link) => (
      <a
        key={link.url}
        href={link.url}
        aria-label={`${project.title}: ${link.label}`}
        className="flex min-h-11 min-w-11 items-center justify-center px-2 font-bold text-primary underline-offset-4 last:-mr-2 hover:underline"
      >
        {link.label}
      </a>
    ))}
  </div>
);

const HighlightedProject = ({ project }: { project: Project }) => {
  const { title, description, tags, highlight } = project;

  return (
    <li className="panel flex flex-col gap-3 rounded-panel p-5 md:p-7">
      <div className="flex items-center justify-between gap-4">
        <h4 className="type-title text-xl">{title}</h4>
        <ProjectLinks project={project} />
      </div>
      <p className="text-soft">{description}</p>
      <div className="mt-auto grid gap-3 pt-2">
        {highlight && "metric" in highlight && (
          <p>
            <MetricValue metric={highlight.metric} className="text-2xl" />{" "}
            <span className="block text-[0.95rem] text-muted">{highlight.metric.label}</span>{" "}
            <span className="block text-sm text-subtle">{highlight.metric.detail}</span>
          </p>
        )}
        {highlight && "fact" in highlight && (
          <p className="flex items-center gap-3 font-semibold">
            <span aria-hidden="true" className="light" />
            {highlight.fact}
          </p>
        )}
        <TagList label={`Built with, ${title}`} tags={tags} />
      </div>
    </li>
  );
};

const ProjectRow = ({ project }: { project: Project }) => (
  <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 py-3.5 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(12rem,auto)] md:gap-x-10 md:py-5">
    <h4 className="type-title text-lg md:self-end">{project.title}</h4>
    <div className="md:col-start-3 md:row-span-2 md:row-start-1 md:justify-self-end">
      <ProjectLinks project={project} />
    </div>
    <p className="col-span-2 text-muted md:col-span-1 md:mt-1 md:self-start">
      {project.description}
    </p>
    <div className="max-sm:hidden sm:max-md:col-span-2 sm:max-md:mt-1.5 md:col-start-2 md:row-span-2 md:row-start-1">
      <TagList label={`Built with, ${project.title}`} tags={project.tags} />
    </div>
  </li>
);

const highlighted = projects.filter(({ highlight }) => highlight);
const others = projects.filter(({ highlight }) => !highlight);
// The rest open on request, which keeps the page short on phones.
const FIRST_ROWS = 2;

const Projects = () => (
  <Section
    id="Projects"
    title="Selected work"
    description="A tool I built for AI agents, then three production projects: the problem, what I did, and what changed."
  >
    {caseStudies.map((study) => (
      <Study key={study.slug} study={study} />
    ))}

    <div className="border-t border-line pt-8 md:pt-14">
      <h3 className="type-wide text-[clamp(1.45rem,2.4vw,2rem)]">Personal projects</h3>
      <p className="mt-2 text-muted">
        All built by me. The private ones have no links, because their code isn&apos;t public.
      </p>
      <ul className="mt-6 grid gap-4 md:mt-8 lg:grid-cols-3 lg:gap-5">
        {highlighted.map((project) => (
          <HighlightedProject key={project.title} project={project} />
        ))}
      </ul>

      <ul className="mt-4 divide-y divide-line md:mt-6">
        {others.slice(0, FIRST_ROWS).map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </ul>
      <details className="opens-smoothly group border-y border-line">
        <summary className="flex min-h-14 list-none items-center justify-between gap-4 font-bold text-primary [&::-webkit-details-marker]:hidden">
          {others.length - FIRST_ROWS} more projects and earlier coursework
          <FiChevronDown
            aria-hidden="true"
            className="size-6 transition-transform duration-300 group-open:rotate-180"
          />
        </summary>
        <ul className="divide-y divide-line border-t border-line">
          {others.slice(FIRST_ROWS).map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </ul>
        <p className="flex flex-wrap items-center gap-x-6 border-t border-line py-3 text-[0.95rem] text-subtle">
          Coursework:
          {coursework.map((item) => (
            <a
              key={item.url}
              href={item.url}
              className="flex min-h-11 items-center text-muted underline underline-offset-4 hover:text-primary"
            >
              {item.title}
            </a>
          ))}
        </p>
      </details>
    </div>
  </Section>
);

export default Projects;
