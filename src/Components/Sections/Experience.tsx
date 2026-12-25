import { FiChevronDown } from "react-icons/fi";
import { type Experience as Job, experiences } from "@/Data/Constant";
import { formatPeriod, placeSpan, toYearMonth, yearTicks } from "@/Utils/Timeline";
import { withBasePath } from "@/Utils/Site";
import { ArrowRight, LogoTile, Section, TagList } from "../UI/Primitives";

// The day the site was built. Each deploy moves the current job's end along.
const today = toYearMonth(new Date());
const firstYear = experiences.map(({ start }) => start).sort()[0].slice(0, 4);
const axis = { start: `${firstYear}-01`, end: today };

const percent = ({ left, width }: { left: number; width?: number }) => ({
  left: `${left}%`,
  ...(width !== undefined && { width: `${width}%` }),
});

const JobRow = ({ job, isCurrent }: { job: Job; isCurrent: boolean }) => (
  <details className="job opens-smoothly border-t border-line" open={isCurrent}>
    <summary className="job-grid group min-h-11 list-none items-center py-4 md:py-5 [&::-webkit-details-marker]:hidden">
      <span className="flex items-center gap-4">
        <LogoTile src={job.image} />
        <span className="min-w-0 leading-snug">
          <h3>
            <span className="type-title block text-lg transition-colors group-hover:text-primary">
              {job.company}
            </span>{" "}
            <span className="slashed text-[0.95rem] text-muted">
              <span className="font-semibold text-soft">{job.role}</span>{" "}
              <span className="font-normal">{job.location}</span>
            </span>
          </h3>
          <span className="block text-[0.95rem] text-muted">
            {formatPeriod(job.start, job.end)}
          </span>
        </span>
      </span>
      <span aria-hidden="true" className="job-lane">
        <span className="job-span" style={percent(placeSpan(job.start, job.end ?? today, axis))} />
      </span>
      <FiChevronDown
        aria-hidden="true"
        className="job-arrow size-6 text-primary transition-transform duration-300"
      />
    </summary>

    <div className="pb-6 lg:pl-17">
      <ul role="list" className="list-lights max-w-3xl text-soft">
        {job.impactBullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <div className="mt-5">
        <TagList label={`Built with, ${job.company}`} tags={job.skills} />
      </div>
      {job.caseStudySlug && (
        <a
          href={withBasePath(`/work/${job.caseStudySlug}/`)}
          className="mt-2 inline-flex min-h-11 items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
        >
          {job.company} case study <ArrowRight />
        </a>
      )}
    </div>
  </details>
);

const Experience = () => (
  <Section
    id="Experience"
    title="Experience"
    description="Drawn to scale. Open a job for what I did there."
  >
    <div aria-hidden="true" className="job-grid pb-3 text-sm text-subtle">
      <span className="job-years">
        {yearTicks(axis).map(({ year, left }) => (
          <span key={year} className="absolute" style={percent({ left })}>
            {year}
          </span>
        ))}
      </span>
    </div>
    <ol className="border-b border-line">
      {experiences.map((job) => (
        <li key={job.id}>
          <JobRow job={job} isCurrent={!job.end} />
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
