import Image from "next/image";
import type { CaseStudy, Screen } from "@/Data/Constant";
import Choices from "./UI/Choices";
import { ArrowRight } from "./UI/Primitives";

/** The address without the parts that only the site itself needs. */
const shortAddress = (url: string) => {
  const { host, pathname } = new URL(url);
  return host + pathname;
};

const ScreenPicture = ({ screen, captionLabel }: { screen: Screen; captionLabel?: string }) => {
  const { name, caption, url, image, phoneImage } = screen;

  return (
    <figure className="group relative">
      <picture
        className={`block overflow-hidden rounded-control border border-line bg-background/70 transition-colors ${
          url ? "group-hover:border-line-strong" : ""
        }`}
      >
        <source
          media="(width < 40rem)"
          srcSet={phoneImage.src}
          width={phoneImage.width}
          height={phoneImage.height}
        />
        <Image src={image} alt={`Screenshot of ${name}`} className="w-full" />
      </picture>
      <figcaption className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <span className="min-w-0">
          {captionLabel && <span className="block text-sm text-subtle">{captionLabel}</span>}
          <span className={`block leading-snug text-pretty ${url ? "font-bold" : "text-soft"}`}>
            {caption}
          </span>
          {url && (
            <span className="block text-sm break-words text-muted">{shortAddress(url)}</span>
          )}
        </span>
        {/* The link covers the picture too. */}
        {url && (
          <a
            href={url}
            className="flex min-h-11 items-center gap-2 font-bold text-primary underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            <span>
              Open this page<span className="sr-only">: {name}</span>
            </span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        )}
      </figcaption>
    </figure>
  );
};

interface RealScreensProps extends NonNullable<CaseStudy["screens"]> {
  slug: string;
}

/** Pictures of the real product, one at a time. Public pages link to the page itself. */
const RealScreens = ({ slug, title, intro, captionLabel, items }: RealScreensProps) => (
  <div className="panel rounded-panel p-5 sm:p-7">
    <Choices
      name={`${slug}-screen`}
      legend={
        <>
          <span className="type-title block text-lg leading-snug">{title}</span>
          <span className="mt-2 block text-base leading-normal text-pretty text-muted">{intro}</span>
        </>
      }
      items={items.map((screen) => ({
        label: screen.kind,
        content: <ScreenPicture screen={screen} captionLabel={captionLabel} />,
      }))}
    />
  </div>
);

export default RealScreens;
