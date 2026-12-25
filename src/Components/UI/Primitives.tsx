import Image, { type StaticImageData } from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { FiLock } from "react-icons/fi";
import type { Metric } from "@/Data/Constant";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-control font-bold whitespace-nowrap transition duration-150 active:scale-[0.98]";

const buttonStyles = {
  primary: "bg-primary text-ink hover:bg-primary-bright hover:shadow-[0_0_2.5rem_rgb(255_176_114/0.35)]",
  secondary:
    "border border-line-strong bg-background/40 text-text hover:border-primary hover:text-primary",
};

const buttonSizes = {
  normal: "min-h-13 px-6 text-base",
  small: "min-h-11 px-4 text-[0.95rem]",
};

export const buttonClass = (
  variant: keyof typeof buttonStyles = "primary",
  size: keyof typeof buttonSizes = "normal",
) => `${buttonBase} ${buttonStyles[variant]} ${buttonSizes[size]}`;

export const Container = ({ className = "", ...props }: ComponentProps<"div">) => (
  <div className={`mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12 ${className}`} {...props} />
);

/** Gives a piece of a case study the same name on every page, so the browser can carry it across. */
export const sharedPart = (part: "logo" | "title" | "panel", slug: string) => ({
  viewTransitionName: `case-${part}-${slug}`,
});

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  /** Puts the heading beside the content on wide screens, for quieter sections. */
  split?: boolean;
  children: ReactNode;
}

export const Section = ({ id, title, description, split = false, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={split ? "py-9 md:py-16" : "py-12 md:py-24"}
  >
    <Container className={split ? "gap-x-16 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]" : ""}>
      <header className={split ? "mb-6 max-w-2xl" : "mb-7 max-w-2xl md:mb-14"}>
        <h2
          id={`${id}-title`}
          className={`type-wide leading-[1.08] ${
            split ? "text-[clamp(1.6rem,2.4vw,2rem)]" : "text-[clamp(1.9rem,4.2vw,3.25rem)]"
          }`}
        >
          {title}
        </h2>
        {description && <p className="mt-3 text-muted md:mt-4 md:text-lg">{description}</p>}
      </header>
      <div>{children}</div>
    </Container>
  </section>
);

/** Tools in one quiet line, such as "Next.js / Zustand / SEO". */
export const TagList = ({ label, tags }: { label: string; tags: string[] }) => (
  <ul aria-label={label} className="slashed text-[0.95rem] text-subtle">
    {tags.map((tag) => (
      <li key={tag}>{tag}</li>
    ))}
  </ul>
);

export const LogoTile = ({ src }: { src: StaticImageData }) => (
  <span className="flex size-13 shrink-0 items-center justify-center rounded-control bg-white p-1.5">
    {/* Decorative: the company name is always written next to it. */}
    <Image src={src} alt="" width={40} height={40} className="size-10 object-contain" />
  </span>
);

/** For work with no link, because its code is not public. */
export const PrivateMark = () => (
  <span className="flex items-center gap-1.5 text-sm text-subtle">
    <FiLock aria-hidden="true" />
    Private
  </span>
);

export const ArrowRight = ({ className = "size-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M4 12h15m-6-6 6 6-6 6"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Shows "42 → 85" and reads as "from 42 to 85" for screen readers. */
export const MetricValue = ({ metric, className = "" }: { metric: Metric; className?: string }) =>
  metric.from ? (
    <span className={`type-wide inline-flex items-center gap-2 ${className}`}>
      <span className="sr-only">from </span>
      <span className="text-subtle">{metric.from}</span>
      <ArrowRight className="size-[0.62em] text-subtle" />
      <span className="sr-only"> to </span>
      <span className="text-primary">{metric.value}</span>
    </span>
  ) : (
    <span className={`type-wide text-primary ${className}`}>{metric.value}</span>
  );
