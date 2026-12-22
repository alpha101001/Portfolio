import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/Components/JsonLd";
import { ArrowRight, buttonClass, Container, LogoTile, MetricValue, TagList } from "@/Components/UI/Primitives";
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

const CaseStudyPage = async ({ params }: CaseStudyPageProps) => {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();

  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <Container className="max-w-[820px] py-10 md:py-16">
      <JsonLd data={caseStudyJsonLd(study)} />

      <article>
        <a
          href={withBasePath("/#Projects")}
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-muted transition-colors hover:text-primary"
        >
          <ArrowRight className="size-4 rotate-180" /> All work
        </a>

        <header className="mt-4">
          <div className="flex items-center gap-4">
            <LogoTile src={study.image} />
            <div>
              <p className="font-semibold">{study.company}</p>
              {study.role && (
                <p className="text-sm text-subtle">
                  {study.role}
                  {study.date && ` · ${study.date}`}
                </p>
              )}
            </div>
          </div>
          <h1 className="mt-6 text-[clamp(2rem,5vw,3.1rem)] leading-[1.1] font-extrabold tracking-tight text-balance">
            {study.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{study.summary}</p>
        </header>

        {study.metrics.length > 0 && (
          <ul aria-label="Results" className="mt-8 grid gap-3 sm:grid-cols-2">
            {study.metrics.map((metric) => (
              <li key={metric.label} className="panel rounded-card p-5">
                <MetricValue metric={metric} className="text-4xl" />
                <p className="mt-2 font-semibold">{metric.label}</p>
                <p className="text-sm text-subtle">{metric.detail}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 grid gap-9 text-lg leading-relaxed text-muted [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-text">
          <section>
            <h2>The problem</h2>
            <p>{study.problem}</p>
          </section>
          <section>
            <h2>What I did</h2>
            <ul className="grid list-disc gap-2.5 pl-6 marker:text-primary">
              {study.work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>The result</h2>
            <p>{study.result}</p>
          </section>
          <section>
            <h2>Built with</h2>
            <TagList label="Technologies" tags={study.tags} />
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={withBasePath("/#Contact")} className={buttonClass()}>
            Talk to me about this work
          </a>
          <a href={study.website.url} className={buttonClass("secondary")}>
            {study.website.label}
          </a>
        </div>
      </article>

      <nav aria-label="Next case study" className="mt-14 border-t border-line pt-6">
        <a
          href={withBasePath(`/work/${next.slug}/`)}
          className="group flex items-center justify-between gap-6 py-2"
        >
          <span>
            <span className="block text-sm text-subtle">Next: {next.company}</span>
            <span className="text-xl font-extrabold transition-colors group-hover:text-primary">
              {next.title}
            </span>
          </span>
          <ArrowRight className="size-6 shrink-0 text-primary" />
        </a>
      </nav>
    </Container>
  );
};

export default CaseStudyPage;
