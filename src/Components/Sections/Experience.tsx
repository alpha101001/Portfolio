import { experiences } from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import { ArrowRight, LogoTile, Section, TagList } from "../UI/Primitives";

const Experience = () => (
  <Section id="Experience" title="Experience">
    <ol className="grid gap-5 border-l-2 border-line pl-5 md:pl-8">
      {experiences.map((job) => (
        <li key={job.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-8 -left-[1.72rem] size-3 rounded-full border-2 border-primary bg-background md:-left-[2.47rem]"
          />
          <article className="panel rounded-card p-5 md:p-6">
            <div className="flex items-start gap-4">
              <LogoTile src={job.image} />
              <div>
                <h3 className="text-lg leading-snug font-extrabold">
                  {job.role}, <span className="text-primary">{job.company}</span>
                </h3>
                <p className="mt-1 text-sm text-subtle">
                  {job.date} · {job.location}
                </p>
              </div>
            </div>
            <ul className="my-4 grid list-disc gap-1.5 pl-5 leading-relaxed text-muted marker:text-primary">
              {job.impactBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <TagList label={`Built with, ${job.company}`} tags={job.skills} />
            {job.caseStudySlug && (
              <a
                href={withBasePath(`/work/${job.caseStudySlug}/`)}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
              >
                {job.company} case study <ArrowRight />
              </a>
            )}
          </article>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
