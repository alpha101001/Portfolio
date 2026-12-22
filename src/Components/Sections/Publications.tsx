import { publications } from "@/Data/Constant";
import { Section } from "../UI/Primitives";

const Publications = () => (
  <Section
    id="ConferencePapers"
    title="Publications"
    description="Three papers on blockchain systems, published at IEEE and ACM conferences in 2023."
  >
    <ul className="grid gap-5 lg:grid-cols-3">
      {publications.map((paper) => (
        <li key={paper.doi} className="panel relative flex flex-col rounded-card p-5 transition-colors hover:border-line-strong md:p-6">
          <p className="text-sm font-semibold text-primary">
            {paper.authorPosition} · {paper.venue}
          </p>
          <h3 className="mt-2 leading-snug font-semibold">
            <a href={paper.url} className="after:absolute after:inset-0 after:rounded-card">
              {paper.title}
            </a>
          </h3>
          <p className="mt-3 text-muted">{paper.description}</p>
        </li>
      ))}
    </ul>
  </Section>
);

export default Publications;
