import { publications } from "@/Data/Constant";
import { Section } from "../UI/Primitives";

const Publications = () => (
  <Section
    id="ConferencePapers"
    title="Publications"
    description="Three papers on blockchain systems, published at IEEE and ACM conferences in 2023."
    split
  >
    <ul className="divide-y divide-line border-y border-line">
      {publications.map((paper) => (
        <li key={paper.doi} className="group relative py-4 md:py-6">
          <p className="slashed text-[0.95rem] text-subtle">
            <span className="font-semibold text-primary">{paper.authorPosition}</span>{" "}
            <span>{paper.venue}</span>
          </p>
          <h3 className="mt-1.5 max-w-3xl leading-snug font-bold md:text-lg">
            <a
              href={paper.url}
              className="transition-colors group-hover:text-primary after:absolute after:-inset-x-3 after:inset-y-1 after:rounded-card"
            >
              {paper.title}
            </a>
          </h3>
          {/* On phones the long titles already say this. */}
          <p className="mt-2 max-w-3xl text-muted max-sm:hidden">{paper.description}</p>
        </li>
      ))}
    </ul>
  </Section>
);

export default Publications;
