import { bio } from "@/Data/Constant";
import { Container } from "./UI/Primitives";

const profiles = [
  { label: "GitHub", url: bio.github },
  { label: "LinkedIn", url: bio.linkedin },
  { label: "LeetCode", url: bio.leetcode },
  { label: "TryHackMe", url: bio.tryHackMe },
];

const Footer = () => (
  <footer className="border-t border-line py-8">
    <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
      <p className="text-muted">
        {bio.name}, {bio.role.toLowerCase()} in {bio.location}
      </p>
      <ul className="flex flex-wrap gap-x-5">
        {profiles.map((profile) => (
          <li key={profile.label}>
            <a
              href={profile.url}
              className="flex min-h-11 items-center font-semibold text-muted transition-colors hover:text-primary"
            >
              {profile.label}
            </a>
          </li>
        ))}
      </ul>
    </Container>
  </footer>
);

export default Footer;
