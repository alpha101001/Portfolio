import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import portrait from "../../../public/portrait.webp";
import { bio, facts, proofPoints } from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import { buttonClass, Container, MetricValue } from "../UI/Primitives";

const Hero = () => (
  <section id="About" aria-labelledby="About-title" className="pt-7 pb-10 md:pt-16 md:pb-14">
    <Container>
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-5 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-x-16">
        <Image
          src={portrait}
          alt="Portrait of Avishek Roy"
          priority
          className="size-22 rounded-full border-2 border-line-strong object-cover lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:size-76"
        />

        <div className="lg:col-start-1">
          <h1 id="About-title" className="text-xl leading-snug font-extrabold sm:text-2xl">
            {bio.name}
            <span className="sr-only sm:not-sr-only">, </span>
            <span className="block text-primary sm:inline">{bio.role}</span>
          </h1>
          <p className="mt-1 text-sm text-muted sm:text-base">
            {bio.stackLine}
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Remote, {bio.timeZone}</span>
          </p>
        </div>

        <p className="col-span-2 text-[clamp(2.05rem,6vw,3.75rem)] leading-[1.08] font-extrabold tracking-tight text-balance lg:col-span-1 lg:col-start-1">
          {bio.headline}
        </p>

        <p className="col-span-2 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:col-span-1 lg:col-start-1">
          {bio.valueProposition}
        </p>

        <div className="col-span-2 flex items-center gap-2 sm:gap-3 lg:col-span-1 lg:col-start-1">
          <Link href="/#Projects" className={`${buttonClass()} grow sm:grow-0`}>
            See my work
          </Link>
          <a
            href={withBasePath(bio.resumePath)}
            className={`${buttonClass("secondary")} grow sm:grow-0`}
          >
            Resume
          </a>
          <div className="flex sm:gap-2">
            <a
              href={bio.github}
              className="flex size-12 items-center justify-center rounded-full text-xl text-muted transition-colors hover:text-primary"
              aria-label="GitHub profile"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a
              href={bio.linkedin}
              className="flex size-12 items-center justify-center rounded-full text-xl text-muted transition-colors hover:text-primary"
              aria-label="LinkedIn profile"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <ul aria-label="Results" className="mt-8 grid grid-cols-2 gap-3 md:mt-12 lg:grid-cols-4">
        {proofPoints.map((metric) => (
          <li key={metric.label} className="panel rounded-card p-4 md:p-5">
            <MetricValue metric={metric} className="text-2xl md:text-3xl" />
            <p className="mt-1.5 font-semibold">{metric.label}</p>
            <p className="text-sm text-subtle">{metric.detail}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-7 md:mt-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-2xl font-extrabold">Who is {bio.name}?</h2>
          <p className="mt-3 leading-relaxed text-muted">{bio.about}</p>
        </div>
        <dl className="grid content-start gap-x-6 gap-y-3 sm:grid-cols-2">
          {facts.map((fact) => (
            <div key={fact.label} className="border-l-2 border-line-strong pl-3">
              <dt className="text-sm text-subtle">{fact.label}</dt>
              <dd className="font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  </section>
);

export default Hero;
