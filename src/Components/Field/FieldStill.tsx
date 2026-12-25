import { buildField, STILL_HEIGHT, STILL_WIDTH, stillPaths } from "@/Utils/Field";

const { screens, lights, first } = stillPaths(buildField());

interface FieldStillProps {
  /** Off shows the scene before any extra page was found. */
  lit?: boolean;
  className?: string;
}

/** The hero scene as a picture. Render it on the server, so the geometry never runs at load. */
const FieldStill = ({ lit = true, className = "" }: FieldStillProps) => (
  <svg
    viewBox={`0 0 ${STILL_WIDTH} ${STILL_HEIGHT}`}
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g stroke="var(--color-accent)">
      <path d={screens} strokeOpacity="0.34" vectorEffect="non-scaling-stroke" />
      <path d={lights} strokeOpacity="0.5" strokeWidth="3.5" />
    </g>
    <g stroke="var(--color-primary-bright)" strokeWidth="4">
      {lit && <path d={lights} className="field-lit" />}
      <path d={first} />
    </g>
  </svg>
);

export default FieldStill;
