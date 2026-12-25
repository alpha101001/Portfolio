import Image from "next/image";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import portrait from "@/assets/Portrait.webp";
import { bio, facts, proofPoints } from "@/Data/Constant";
import { withBasePath } from "@/Utils/Site";
import FieldStill from "../Field/FieldStill";
import HeroField from "../Field/HeroField";
import { buttonClass, Container } from "../UI/Primitives";

const [score, pages, ...otherProof] = proofPoints;

const iconLinkClass =
  "flex size-13 items-center justify-center rounded-control text-xl text-muted transition-colors hover:text-primary";

const Hero = () => (
  <section id="About" aria-labelledby="About-title">
    <HeroField pages={pages} score={score} company="Shadhin Music" still={<FieldStill />}>
      <h1 id="About-title" className="text-lg font-semibold sm:text-xl">
        {bio.name}, <span className="text-primary max-sm:block">{bio.role}</span>
      </h1>
      <ul aria-label="Stack and location" className="slashed mt-1 text-[0.95rem] text-muted">
        {bio.stackLine.split(" · ").map((item, index) => (
          // Three fit on a phone, next to the location.
          <li key={item} className={index > 2 ? "max-sm:hidden" : undefined}>
            {item}
          </li>
        ))}
        <li>Remote, {bio.timeZone}</li>
      </ul>
      <p className="type-wide mt-4 2xl:mt-6 text-[clamp(2rem,min(4.9vw,9svh),6rem)] leading-[1.03]">
        {bio.headline}
      </p>
      <p className="mt-6 max-w-[36rem] text-soft md:text-lg">{bio.valueProposition}</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={withBasePath("/#Workflow")} className={buttonClass()}>
          See how I work
        </a>
        <a href={withBasePath("/#Contact")} className={buttonClass("secondary")}>
          Contact me
        </a>
        <div className="flex max-sm:-my-2 max-sm:-ml-4 max-sm:w-full">
          <a href={bio.github} className={iconLinkClass} aria-label="GitHub profile">
            <FaGithub aria-hidden="true" />
          </a>
          <a href={bio.linkedin} className={iconLinkClass} aria-label="LinkedIn profile">
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </div>
      </div>
    </HeroField>

    {/* On phones the portrait sits beside the heading. On wide screens it has its own column. */}
    <Container className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-5 gap-y-5 py-10 md:py-24 lg:grid-cols-[16rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16">
      {/* The wrapper does the clipping, because images ignore corner-shape. */}
      <div className="size-24 overflow-hidden rounded-full lg:row-span-2 lg:size-64 lg:self-start">
        <Image src={portrait} alt="Portrait of Avishek Roy" className="size-full object-cover" />
      </div>
      <h2 className="type-wide text-[clamp(1.4rem,2.8vw,2.25rem)] leading-tight">
        Who is {bio.name}?
      </h2>
      <div className="max-lg:col-span-2 lg:col-start-2 lg:self-start">
        <p className="max-w-3xl text-soft md:text-xl md:leading-relaxed">{bio.about}</p>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 md:mt-9 md:gap-x-10 md:gap-y-6 xl:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t border-line pt-3">
              <dt className="text-sm text-subtle">{fact.label}</dt>
              <dd className="mt-1 leading-snug font-semibold">{fact.value}</dd>
            </div>
          ))}
          {otherProof.map((proof) => (
            <div key={proof.label} className="border-t border-line pt-3">
              <dt className="text-sm text-subtle">{proof.label}</dt>
              <dd className="mt-1 leading-snug font-semibold">
                {proof.value} <span className="font-normal text-muted">({proof.detail})</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  </section>
);

export default Hero;
