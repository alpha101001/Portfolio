import Image from "next/image";
import { skillGroups } from "@/Data/Constant";
import { Section } from "../UI/Primitives";

const Skills = () => (
  <Section id="Skills" title="Skills">
    <div className="grid gap-5 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <section key={group.title} className="panel rounded-card p-5 md:p-6">
          <h3 className="text-lg font-extrabold">{group.title}</h3>
          <p className="mt-1 text-sm text-subtle">{group.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <li
                key={skill.name}
                className="flex min-h-10 items-center gap-2 rounded-full border border-line bg-white/5 px-3 text-[0.95rem] text-soft"
              >
                {skill.image && (
                  <Image src={skill.image} alt="" width={20} height={20} className="size-5 object-contain" />
                )}
                {skill.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </Section>
);

export default Skills;
