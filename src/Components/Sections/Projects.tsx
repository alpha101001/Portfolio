import { type CaseStudy, caseStudies, coursework, projects } from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import CaseStudyDemo from "../Demos/CaseStudyDemo";
import { ArrowRight, LogoTile, MetricValue, Section, sharedPart, TagList } from "../UI/Primitives";

const Study = ({ study }: { study: CaseStudy }) => (
  <article className="grid gap-8 border-t border-line py-10 md:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
    <div className="group relative flex flex-col items-start gap-4 lg:py-3">
      <div className="flex items-center gap-4">
        <span style={sharedPart("logo", study.slug)}>
          <LogoTile src={study.image} />
        </span>
        <p className="font-semibold text-muted">{study.company}</p>
      </div>
      <h3
        className="type-wide text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.14]"
        style={sharedPart("title", study.slug)}
      >
        {/* The link covers the whole text column, but not the demo beside it. */}
        <a
          href={withBasePath(`/work/${study.slug}/`)}
          className="transition-colors group-hover:text-primary after:absolute after:-inset-3 after:rounded-card"
        >
          {study.title}
        </a>
      </h3>
      <p className="text-soft">{study.summary}</p>
      {study.metrics.length > 0 && (
        <ul aria-label="Results" className="flex flex-wrap gap-x-8 gap-y-3">
          {study.metrics.map((metric) => (
            <li key={metric.label}>
              <MetricValue metric={metric} className="text-2xl md:text-3xl" />
              <span className="block text-sm text-muted">{metric.label}</span>
            </li>
          ))}
        </ul>
      )}
      <TagList label={`Built with, ${study.company}`} tags={study.tags} />
      <p
        aria-hidden="true"
        className="mt-auto flex items-center gap-2 pt-2 font-bold text-primary"
      >
        Read the case study
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </p>
    </div>
    <div className="*:h-full" style={sharedPart("demo", study.slug)}>
      <CaseStudyDemo slug={study.slug} />
    </div>
  </article>
);

const Projects = () => (
  <Section
    id="Projects"
    title="Selected work"
    description="Three production projects: the problem, what I did, and what changed. Each has a small demo of the idea, with made-up data."
  >
    {caseStudies.map((study) => (
      <Study key={study.slug} study={study} />
    ))}

    <div className="border-t border-line pt-10 md:pt-14">
      <h3 className="type-wide text-[clamp(1.45rem,2.4vw,2rem)]">Personal projects</h3>
      <ul className="mt-4 divide-y divide-line">
        {projects.map((project) => (
          <li
            key={project.title}
            className="grid gap-x-10 gap-y-2 py-5 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto] md:items-center"
          >
            <div>
              <h4 className="type-title text-lg">{project.title}</h4>
              <p className="mt-1 text-muted">{project.description}</p>
            </div>
            <TagList label={`Built with, ${project.title}`} tags={project.tags} />
            <p className="flex gap-5 md:min-w-48 md:justify-end">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  aria-label={`${project.title}: ${link.label}`}
                  className="flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-subtle">
        Earlier coursework:{" "}
        {coursework.map((item, index) => (
          <span key={item.url}>
            {index > 0 && ", "}
            <a href={item.url} className="text-muted underline underline-offset-4 hover:text-primary">
              {item.title}
            </a>
          </span>
        ))}
      </p>
    </div>
  </Section>
);

export default Projects;
