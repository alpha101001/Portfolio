import type { MetadataRoute } from "next";
import { caseStudies } from "@/Data/Constant";
import { absoluteUrl } from "@/Utils/Site";

export const dynamic = "force-static";

const sitemap = (): MetadataRoute.Sitemap => [
  { url: absoluteUrl() },
  ...caseStudies.map((study) => ({ url: absoluteUrl(`/work/${study.slug}/`) })),
];

export default sitemap;
