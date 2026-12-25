import { education } from "@/Data/Constant";
import { Section } from "../UI/Primitives";

const Education = () => (
  <Section id="Education" title="Education" split>
    <div className="grid gap-x-12 gap-y-7 md:grid-cols-2">
      <div>
        <h3 className="text-lg leading-snug font-bold">{education.degree}</h3>
        <p className="mt-1 text-soft">{education.school}</p>
        <p className="mt-1 text-[0.95rem] text-subtle">{education.date}</p>
        <ul className="mt-5 grid gap-1.5 text-[0.95rem] text-muted">
          {education.earlier.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <ul role="list" className="list-lights content-start text-soft">
        {education.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Education;
