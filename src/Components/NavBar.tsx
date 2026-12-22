"use client";

import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { withBasePath } from "@/Utils/Site";

const navItems = [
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

  const linkClass = (id: string) =>
    `flex min-h-11 items-center rounded-full px-3 text-[0.95rem] font-semibold transition-colors ${
      active === id ? "bg-primary/12 text-primary" : "text-muted hover:text-primary"
    }`;

  const links = navItems.map((item) => (
    <li key={item.id}>
      <a
        href={withBasePath(`/#${item.id}`)}
        className={linkClass(item.id)}
        aria-current={active === item.id ? "location" : undefined}
        onClick={() => setIsOpen(false)}
      >
        {item.label}
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav
        aria-label="Main"
        className="glass-nav mx-auto max-w-[1120px] rounded-[1.75rem] py-1.5 pr-1.5 pl-5"
      >
        <div className="flex items-center justify-between gap-3">
          <a
            href={withBasePath("/")}
            className="flex min-h-11 items-center text-lg font-extrabold"
          >
            {name}
          </a>

          <ul className="hidden items-center gap-1 lg:flex">{links}</ul>

          <div className="flex items-center gap-1.5">
            <a
              href={withBasePath(resumePath)}
              className="flex min-h-11 items-center rounded-full bg-primary px-4 text-[0.95rem] font-semibold text-background transition-colors hover:bg-warning"
            >
              Resume
            </a>
            <button
              ref={menuButton}
              type="button"
              className="flex size-11 items-center justify-center rounded-full border border-line text-xl lg:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </div>

        <ul id="mobile-menu" hidden={!isOpen} className="grid gap-1 pt-2 pr-3.5 pb-3 lg:hidden">
          {links}
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
