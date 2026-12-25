import type { Metadata } from "next";
import JsonLd from "@/Components/JsonLd";
import Contact from "@/Components/Sections/Contact";
import Education from "@/Components/Sections/Education";
import Experience from "@/Components/Sections/Experience";
import Hero from "@/Components/Sections/Hero";
import Projects from "@/Components/Sections/Projects";
import Publications from "@/Components/Sections/Publications";
import Skills from "@/Components/Sections/Skills";
import Workflow from "@/Components/Sections/Workflow";
import { homeDescription, homeJsonLd, homeTitle, pageMetadata } from "@/Data/Seo";

export const metadata: Metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  type: "profile",
});

const HomePage = () => (
  <>
    <JsonLd data={homeJsonLd} />
    <Hero />
    <Workflow />
    <Projects />
    <Experience />
    <Skills />
    <Publications />
    <Education />
    <Contact />
  </>
);

export default HomePage;
