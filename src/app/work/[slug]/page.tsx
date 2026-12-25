import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/Components/JsonLd";
import RealScreens from "@/Components/RealScreens";
import {
  ArrowRight,
  buttonClass,
  Container,
  LogoTile,
  MetricValue,
  PrivateMark,
  sharedPart,
  TagList,
} from "@/Components/UI/Primitives";
import { bio, caseStudies } from "@/Data/Constant";
import { caseStudyJsonLd, pageMetadata } from "@/Data/Seo";
import { withBasePath } from "@/Utils/Site";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

// Only the case studies below exist. Any other address shows the 404 page.
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: CaseStudyPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};

  return pageMetadata({
    title: `${study.company} case study: ${study.title} | ${bio.name}`,
    description: study.summary,
    path: `/work/${study.slug}/`,
    type: "article",
  });
};

const headingClass = "type-wide text-[clamp(1.4rem,2.2vw,1.75rem)] leading-tight";

const CaseStudyPage = async ({ params }: CaseStudyPageProps) => {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();

  const next = caseStudies[(index + 1) % caseStudies.length];
  const facts = [
    { label: "Role", value: study.role },
    { label: "When", value: study.date },
  ].filter(({ value }) => value);

  return (
    <Container className="pt-6 pb-16 md:pt-10 md:pb-24">
      <JsonLd data={caseStudyJsonLd(study)} />

      <article>
        <a
          href={withBasePath("/#Projects")}
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-muted transition-colors hover:text-primary"
        >
          <ArrowRight className="size-4 rotate-180" /> All work
        </a>

        <div className="mt-6 flex flex-col gap-10 md:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <header className="max-w-4xl">
            <div className="flex items-center gap-4">
              <span style={sharedPart("logo", study.slug)}>
                <LogoTile src={study.image} />
              </span>
              <p className="font-semibold text-muted">{study.company}</p>
              {!study.website && <PrivateMark />}
            </div>
            <h1
              className="type-wide mt-6 text-[clamp(2rem,5vw,4.25rem)] leading-[1.04]"
              style={sharedPart("title", study.slug)}
            >
              {study.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-soft md:text-xl">{study.summary}</p>
          </header>

          {study.metrics.length > 0 && (
            <ul aria-label="Results" className="flex shrink-0 flex-wrap gap-x-14 gap-y-7 lg:flex-col">
              {study.metrics.map((metric) => (
                <li key={metric.label}>
                  <MetricValue metric={metric} className="text-[clamp(2.2rem,4vw,3.25rem)]" />
                  <p className="mt-1 font-semibold">{metric.label}</p>
                  <p className="text-[0.95rem] text-subtle">{metric.detail}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-10 border-t border-line pt-10 md:mt-16 md:pt-14 lg:grid-cols-[17rem_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]">
          <div className="grid content-start gap-6 max-lg:sm:grid-cols-2 lg:sticky lg:top-28 lg:self-start">
            <dl className="grid content-start gap-5">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-subtle">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h2 className="mb-1 text-sm text-subtle">Built with</h2>
              <TagList label="Technologies" tags={study.tags} />
            </div>
          </div>

          <div className="grid gap-12 text-soft md:text-lg">
            <section className="max-w-3xl">
              <h2 className={headingClass}>The problem</h2>
              <p className="mt-4">{study.problem}</p>
            </section>
            {/* On the home page, a case without real screens lists this work instead. */}
            <section
              className="max-w-3xl"
              style={study.screens ? undefined : sharedPart("panel", study.slug)}
            >
              <h2 className={headingClass}>What I did</h2>
              <ul role="list" className="list-lights mt-4 gap-3">
                {study.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            {study.screens && (
              <div className="max-w-3xl text-base 2xl:max-w-[62rem]" style={sharedPart("panel", study.slug)}>
                <RealScreens slug={study.slug} {...study.screens} />
              </div>
            )}
            <section className="max-w-3xl">
              <h2 className={headingClass}>The result</h2>
              <p className="mt-4">{study.result}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={withBasePath("/#Contact")} className={buttonClass()}>
                  Talk to me about this work
                </a>
                {study.website && (
                  <a href={study.website.url} className={buttonClass("secondary")}>
                    {study.website.label}
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>
      </article>

      <nav aria-label="Next case study" className="mt-16 border-t border-line pt-8 md:mt-24">
        <a
          href={withBasePath(`/work/${next.slug}/`)}
          className="group flex items-center justify-between gap-6 rounded-card py-3"
        >
          <span>
            <span className="block text-[0.95rem] text-subtle">Next: {next.company}</span>
            <span
              className="type-wide mt-1 block text-[clamp(1.4rem,3vw,2.5rem)] leading-tight transition-colors group-hover:text-primary"
              style={sharedPart("title", next.slug)}
            >
              {next.title}
            </span>
          </span>
          <ArrowRight className="size-8 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
        </a>
      </nav>
    </Container>
  );
};

export default CaseStudyPage;
