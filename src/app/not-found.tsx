import type { Metadata } from "next";
import { buttonClass, Container } from "@/Components/UI/Primitives";
import { withBasePath } from "@/Utils/Site";

export const metadata: Metadata = { title: "Page not found | Avishek Roy" };

const NotFound = () => (
  <Container className="py-24 text-center md:py-36">
    <h1 className="text-4xl font-extrabold">This page doesn&apos;t exist</h1>
    <p className="mt-3 text-lg text-muted">The link may be old or mistyped.</p>
    <a href={withBasePath("/")} className={`${buttonClass()} mt-8`}>
      Go to the home page
    </a>
  </Container>
);

export default NotFound;
