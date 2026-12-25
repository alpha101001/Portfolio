import Image from "next/image";
import { caseStudies, experiences, projects, skillAliases, skillGroups } from "@/Data/Constant";
import { type Place, placesFor } from "@/Utils/SkillMap";
import { withBasePath } from "@/Utils/Site";
import { formatPeriod } from "@/Utils/Timeline";
import SkillMap from "../SkillMap";
import { Section } from "../UI/Primitives";

const allPlaces: Place[] = [
  ...experiences.map((job) => {
    const study = caseStudies.find(({ slug }) => slug === job.caseStudySlug);
    return {
      id: job.id,
      name: job.shortName ?? job.company,
      note: formatPeriod(job.start, job.end),
      href: withBasePath(study ? `/work/${study.slug}/` : "/#Experience"),
      tags: [...job.skills, ...(job.alsoUsed ?? []), ...(study?.tags ?? [])],
    };
  }),
  ...caseStudies
    .filter(({ slug }) => !experiences.some((job) => job.caseStudySlug === slug))
    .map((study) => ({
      id: study.slug,
      name: study.company,
      note: "Case study",
      href: withBasePath(`/work/${study.slug}/`),
      tags: [...study.tags, ...(study.alsoUsed ?? [])],
    })),
  ...projects.map((project) => ({
    id: project.title,
    name: project.title,
    note: project.links.length > 0 ? "Personal project" : "Private project",
    href: project.links[0]?.url,
    tags: [...project.tags, ...(project.alsoUsed ?? [])],
  })),
];

const names = skillGroups.flatMap(({ skills }) => skills.map(({ name }) => name));
const places = allPlaces.filter(({ id }) =>
  names.some((name) => placesFor(name, allPlaces, skillAliases).includes(id)),
);

const groups = skillGroups.map((group) => ({
  ...group,
  skills: group.skills.map((skill) => ({
    ...skill,
    places: placesFor(skill.name, places, skillAliases),
  })),
}));

const mapped = groups
  .map(({ title, skills }) => ({ title, skills: skills.filter((skill) => skill.places.length > 0) }))
  .filter(({ skills }) => skills.length > 0);

// Skills with no public place to point to are listed as they are, without a claim.
const others = groups
  .map((group) => ({ ...group, skills: group.skills.filter((skill) => skill.places.length === 0) }))
  .filter(({ skills }) => skills.length > 0);

const Skills = () => (
  <Section
    id="Skills"
    title="Skills"
    description="Pick a skill to see where I used it, or a place to see what I used there."
  >
    <SkillMap groups={mapped} places={places} />

    <div className="mt-8 grid gap-7 border-t border-line pt-7 md:mt-14 md:grid-cols-2 md:pt-10 md:gap-16">
      {others.map((group) => (
        <div key={group.title}>
          <h3 className="type-title text-lg">{group.title}</h3>
          <p className="mt-1 text-muted">{group.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3 font-semibold text-soft">
            {group.skills.map(({ name, image }) => (
              <li key={name} className="flex items-center gap-2.5">
                {image && <Image src={image} alt="" width={20} height={20} className="size-5 object-contain" />}
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
