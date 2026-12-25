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
        {bio.name}, <span className="text-primary">{bio.role}</span>
      </h1>
      <p className="type-wide mt-4 text-[clamp(2rem,4.9vw,4.35rem)] leading-[1.03]">
        {bio.headline}
      </p>
      <p className="mt-6 max-w-[33rem] text-soft md:text-lg">{bio.valueProposition}</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={withBasePath("/#Projects")} className={buttonClass()}>
          See my work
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

    <Container className="grid gap-x-16 gap-y-10 py-16 md:py-24 lg:grid-cols-[16rem_minmax(0,1fr)]">
      {/* The wrapper does the clipping, because images ignore corner-shape. */}
      <div className="size-40 overflow-hidden rounded-full lg:size-64">
        <Image src={portrait} alt="Portrait of Avishek Roy" className="size-full object-cover" />
      </div>
      <div>
        <h2 className="type-wide text-[clamp(1.6rem,2.8vw,2.25rem)] leading-tight">
          Who is {bio.name}?
        </h2>
        <p className="mt-5 max-w-3xl text-soft md:text-xl md:leading-relaxed">{bio.about}</p>
        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 md:gap-x-10 md:gap-y-6 xl:grid-cols-4">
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
