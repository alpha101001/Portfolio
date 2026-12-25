"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import avatar from "@/assets/Avatar.webp";
import { withBasePath } from "@/Utils/Site";
import { buttonClass, Container } from "./UI/Primitives";

const navItems = [
  { label: "Workflow", id: "Workflow" },
  { label: "Work", id: "Projects" },
  { label: "Experience", id: "Experience" },
  { label: "Skills", id: "Skills" },
  { label: "Publications", id: "ConferencePapers" },
  { label: "Contact", id: "Contact" },
];

/** Highlights the section that currently crosses the middle of the screen. */
const useActiveSection = () => {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
};

interface NavBarProps {
  name: string;
  resumePath: string;
}

const NavBar = ({ name, resumePath }: NavBarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButton.current?.focus();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const links = (className: string) =>
    navItems.map((item) => (
      <li key={item.id}>
        <a
          href={withBasePath(`/#${item.id}`)}
          className={className}
          aria-current={active === item.id ? "location" : undefined}
          onClick={() => setIsOpen(false)}
        >
          {item.label}
        </a>
      </li>
    ));

  return (
    <header data-open={isOpen || undefined} className="glass-nav sticky top-0 z-50">
      <nav aria-label="Main">
        <Container className="flex min-h-18 items-center gap-2">
          <a
            href={withBasePath("/")}
            className="type-title mr-auto flex min-h-11 items-center gap-3 text-lg"
          >
            {/* The wrapper does the clipping, because images ignore corner-shape. */}
            <span className="size-11 overflow-hidden rounded-full">
              <Image src={avatar} alt="" className="size-full" />
            </span>
            <span className="max-sm:sr-only">{name}</span>
          </a>

          <ul className="nav-links relative mr-4 hidden items-center lg:flex">
            {links(
              "relative flex min-h-11 items-center justify-center px-4 font-semibold text-muted transition-colors hover:text-text",
            )}
          </ul>

          <a href={withBasePath(resumePath)} className={buttonClass("secondary", "small")}>
            Resume
          </a>
          <button
            ref={menuButton}
            type="button"
            className="needs-script flex size-11 items-center justify-center rounded-control border border-line-strong text-xl lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </Container>

        <Container className="lg:hidden">
          <ul id="mobile-menu" hidden={!isOpen} className="divide-y divide-line border-t border-line pb-4">
            {links(
              "type-title flex min-h-15 items-center text-2xl text-soft transition-colors hover:text-primary aria-[current]:text-primary",
            )}
          </ul>
        </Container>
      </nav>
    </header>
  );
};

export default NavBar;
