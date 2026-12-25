import type { Metadata } from "next";
import { absoluteUrl, SITE_URL } from "@/Utils/Site";
import { bio, type CaseStudy, publications, skillGroups } from "./Constant";

export const homeTitle = `${bio.name} | AI-Assisted Software Engineer, React & Next.js`;
export const homeDescription =
  "AI-assisted software engineer in Dhaka (UTC+6). I build React and Next.js products with AI agents and a workflow that checks every step. Open to remote work.";

const shareImage = {
  url: absoluteUrl("/share.jpg"),
  width: 1200,
  height: 630,
  alt: `${bio.name}, ${bio.role}. ${bio.headline}`,
};

interface PageMetadata {
  title: string;
  description: string;
  path: string;
  type: "profile" | "article";
}

/** Every page gets its own title, description, canonical address and share preview. */
export const pageMetadata = ({ title, description, path, type }: PageMetadata): Metadata => ({
  title,
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: {
    type,
    title,
    description,
    url: absoluteUrl(path),
    siteName: bio.name,
    locale: "en_US",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
});

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: absoluteUrl(),
      name: bio.name,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: absoluteUrl(),
      name: homeTitle,
      description: homeDescription,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: bio.name,
      url: absoluteUrl(),
      image: absoluteUrl("/portrait.webp"),
      jobTitle: bio.role,
      description: bio.about,
      worksFor: {
        "@type": "Organization",
        name: "Shadhin Music",
        url: "https://shadhinmusic.com/",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Khulna University of Engineering & Technology",
      },
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
      knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
      sameAs: [bio.github, bio.linkedin, bio.leetcode, bio.tryHackMe],
    },
    ...publications.map((paper) => ({
      "@type": "ScholarlyArticle",
      "@id": `https://doi.org/${paper.doi}`,
      headline: paper.title,
      url: paper.url,
      datePublished: paper.datePublished,
      publication: { "@type": "PublicationEvent", name: paper.venue },
      author: paper.authors.map((name) =>
        name === bio.name ? { "@id": personId } : { "@type": "Person", name },
      ),
    })),
  ],
};

export const caseStudyJsonLd = (study: CaseStudy) => {
  const url = absoluteUrl(`/work/${study.slug}/`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        url,
        name: `${study.company}: ${study.title}`,
        description: study.summary,
        keywords: study.tags.join(", "),
        isPartOf: { "@type": "WebSite", "@id": websiteId, name: bio.name, url: absoluteUrl() },
        author: { "@type": "Person", "@id": personId, name: bio.name, url: absoluteUrl() },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: bio.name, item: absoluteUrl() },
          { "@type": "ListItem", position: 2, name: study.company, item: url },
        ],
      },
    ],
  };
};
