import Image from "next/image";
import { Fragment } from "react";
import type { CaseStudy } from "@/Data/Constant";
import { ArrowRight } from "./UI/Primitives";

/** The address without the parts that only the site itself needs. */
const shortAddress = (url: string) => {
  const { host, pathname } = new URL(url);
  return host + pathname;
};

interface LivePagesProps extends NonNullable<CaseStudy["livePages"]> {
  slug: string;
}

/** Pictures of real pages, one at a time. CSS does the switching, so it works without JavaScript. */
const LivePages = ({ slug, intro, pages }: LivePagesProps) => (
  <div className="panel rounded-panel p-5 sm:p-7">
    <fieldset className="live-pages min-w-0">
      <legend className="mb-5">
        <span className="type-title block text-lg leading-snug">Real pages from the live site</span>
        <span className="mt-2 block text-base leading-normal text-pretty text-muted">{intro}</span>
      </legend>

      {pages.map(({ kind, name, title, url, image, phoneImage }, index) => (
        <Fragment key={url}>
          {/* The labels sit side by side and draw one frame together. */}
          <label className="flex-auto border-y border-line bg-background/40 py-1 first-of-type:rounded-l-control first-of-type:border-l first-of-type:pl-1 last-of-type:rounded-r-control last-of-type:border-r last-of-type:pr-1 sm:flex-1">
            <span className="relative block">
              <input
                type="radio"
                name={`${slug}-page`}
                defaultChecked={index === 0}
                className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-control"
              />
              <span className="pointer-events-none relative flex min-h-11 items-center justify-center rounded-[calc(var(--radius-control)-0.25rem)] px-1 text-sm font-bold text-muted transition-colors peer-checked:bg-primary peer-checked:text-ink peer-hover:text-text peer-checked:peer-hover:text-ink sm:px-3 sm:text-[0.95rem]">
                {kind}
              </span>
            </span>
          </label>

          <figure className="group relative mt-4 sm:mt-5">
            <picture className="block overflow-hidden rounded-control border border-line bg-background/70 transition-colors group-hover:border-line-strong">
              <source
                media="(width < 40rem)"
                srcSet={phoneImage.src}
                width={phoneImage.width}
                height={phoneImage.height}
              />
              <Image src={image} alt={`Screenshot of the ${name} page`} className="w-full" />
            </picture>
            <figcaption className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
              <span className="min-w-0">
                <span className="block text-sm text-subtle">What search engines read</span>
                <span className="block leading-snug font-bold text-pretty">{title}</span>
                <span className="block text-sm break-words text-muted">{shortAddress(url)}</span>
              </span>
              {/* The link covers the picture too. */}
              <a
                href={url}
                className="flex min-h-11 items-center gap-2 font-bold text-primary underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                <span>
                  Open this page<span className="sr-only">: {name}</span>
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </figcaption>
          </figure>
        </Fragment>
      ))}
    </fieldset>
  </div>
);

export default LivePages;
