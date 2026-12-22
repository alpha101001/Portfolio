import { education } from "@/Data/Constant";
import { Section } from "../UI/Primitives";

const Education = () => (
  <Section id="Education" title="Education">
    <div className="panel grid gap-6 rounded-card p-5 md:grid-cols-2 md:gap-12 md:p-7">
      <div>
        <h3 className="text-lg leading-snug font-extrabold">{education.degree}</h3>
        <p className="mt-1 font-semibold text-primary">{education.school}</p>
        <p className="mt-1 text-sm text-subtle">{education.date}</p>
        <ul className="mt-4 grid gap-1 text-sm text-subtle">
          {education.earlier.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <ul className="grid list-disc content-start gap-2 pl-5 text-muted marker:text-primary">
        {education.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Education;
