import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass, Container } from "@/Components/UI/Primitives";

export const metadata: Metadata = { title: "Page not found | Avishek Roy" };

const NotFound = () => (
  <Container className="py-24 text-center md:py-36">
    <h1 className="text-4xl font-extrabold">This page doesn&apos;t exist</h1>
    <p className="mt-3 text-lg text-muted">The link may be old or mistyped.</p>
    <Link href="/" className={`${buttonClass()} mt-8`}>
      Go to the home page
    </Link>
  </Container>
);

export default NotFound;
