import type { Metadata } from "next";
import FieldStill from "@/Components/Field/FieldStill";
import { buttonClass, Container } from "@/Components/UI/Primitives";
import { withBasePath } from "@/Utils/Site";

export const metadata: Metadata = { title: "Page not found | Avishek Roy" };

const NotFound = () => (
  <div className="relative isolate flex min-h-[78svh] items-center overflow-clip">
    {/* The hero scene before any page was found. */}
    <FieldStill
      lit={false}
      className="absolute top-[38%] left-1/2 -z-10 w-[max(100%,56rem)] -translate-1/2 opacity-70"
    />
    <Container className="text-center">
      <h1 className="type-wide text-[clamp(2rem,6vw,4.25rem)] leading-[1.05]">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-4 text-lg text-soft">The link may be old or mistyped.</p>
      <a href={withBasePath("/")} className={`${buttonClass()} mt-8`}>
        Go to the home page
      </a>
    </Container>
  </div>
);

export default NotFound;
