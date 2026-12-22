import { type CaseStudy, caseStudies, coursework, projects } from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import { ArrowRight, LogoTile, MetricValue, Section, TagList } from "../UI/Primitives";

const CaseStudyCard = ({ study, featured }: { study: CaseStudy; featured: boolean }) => (
  <article
    className={`panel relative flex flex-col gap-5 rounded-panel p-5 transition-colors hover:border-line-strong md:p-7 ${
      featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-10" : ""
    }`}
  >
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center gap-3">
        <LogoTile src={study.image} />
        <p className="font-semibold text-muted">{study.company}</p>
      </div>
      <h3 className={`leading-snug font-extrabold ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
        {/* The link covers the whole card. */}
        <a
          href={withBasePath(`/work/${study.slug}/`)}
          className="after:absolute after:inset-0 after:rounded-panel"
        >
          {study.title}
        </a>
      </h3>
      <p className="leading-relaxed text-muted">{study.summary}</p>
      <TagList label={`Built with, ${study.company}`} tags={study.tags} />
      <p className="mt-auto flex items-center gap-2 pt-1 font-semibold text-primary" aria-hidden="true">
        Read the case study <ArrowRight />
      </p>
    </div>

    {featured && (
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1" aria-label="Results">
        {study.metrics.map((metric) => (
          <li key={metric.label} className="rounded-card border border-line bg-background/50 p-5">
            <MetricValue metric={metric} className="text-4xl md:text-5xl" />
            <p className="mt-2 font-semibold">{metric.label}</p>
          </li>
        ))}
      </ul>
    )}
  </article>
);

const Projects = () => (
  <Section
    id="Projects"
    title="Selected work"
    description="Three production projects: the problem, what I did, and what changed."
  >
    <div className="grid gap-5 md:grid-cols-2">
      {caseStudies.map((study, index) => (
        <CaseStudyCard key={study.slug} study={study} featured={index === 0} />
      ))}
    </div>

    <h3 className="mt-12 mb-2 text-xl font-extrabold">Personal projects</h3>
    <ul className="divide-y divide-line">
      {projects.map((project) => (
        <li
          key={project.title}
          className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[1.4fr_1fr_14rem] md:items-center"
        >
          <div>
            <h4 className="text-lg font-semibold">{project.title}</h4>
            <p className="text-muted">{project.description}</p>
          </div>
          <TagList label={`Built with, ${project.title}`} tags={project.tags} />
          <p className="flex gap-1 md:justify-end">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                aria-label={`${project.title}: ${link.label}`}
                className="flex min-h-11 items-center pr-3 font-semibold text-primary underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </p>
        </li>
      ))}
    </ul>
    <p className="mt-2 text-sm text-subtle">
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
  </Section>
);

export default Projects;
