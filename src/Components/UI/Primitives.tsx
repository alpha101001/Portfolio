import Image, { type StaticImageData } from "next/image";
import type { ComponentProps, ReactNode } from "react";
import type { Metric } from "@/Data/Constant";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-base font-semibold whitespace-nowrap transition-colors sm:px-6 duration-150";

const buttonStyles = {
  primary: `${buttonBase} bg-primary text-background hover:bg-warning`,
  secondary: `${buttonBase} border border-line bg-white/5 text-text hover:border-line-strong hover:bg-primary/10`,
};

export const buttonClass = (variant: keyof typeof buttonStyles = "primary") =>
  buttonStyles[variant];

export const Container = ({ className = "", ...props }: ComponentProps<"div">) => (
  <div className={`mx-auto w-full max-w-[1120px] px-5 sm:px-6 ${className}`} {...props} />
);

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export const Section = ({ id, title, description, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="py-12 md:py-16">
    <Container>
      <header className="mb-8 max-w-2xl md:mb-10">
        <h2
          id={`${id}-title`}
          className="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-extrabold text-balance"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">{description}</p>
        )}
      </header>
      {children}
    </Container>
  </section>
);

export const Tag = ({ children }: { children: ReactNode }) => (
  <li className="rounded-full border border-line bg-white/5 px-3 py-1 text-sm text-soft">
    {children}
  </li>
);

export const TagList = ({ label, tags }: { label: string; tags: string[] }) => (
  <ul aria-label={label} className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <Tag key={tag}>{tag}</Tag>
    ))}
  </ul>
);

export const LogoTile = ({ src }: { src: StaticImageData }) => (
  <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
    {/* Decorative: the company name is always written next to it. */}
    <Image src={src} alt="" width={44} height={44} className="size-11 object-contain" />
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
    <span className={`inline-flex items-center gap-2 font-extrabold ${className}`}>
      <span className="sr-only">from </span>
      <span className="text-subtle">{metric.from}</span>
      <ArrowRight className="size-[0.62em] text-subtle" />
      <span className="sr-only"> to </span>
      <span className="text-primary">{metric.value}</span>
    </span>
  ) : (
    <span className={`font-extrabold text-primary ${className}`}>{metric.value}</span>
  );
