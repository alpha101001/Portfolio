import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { bio } from "@/Data/Constant";
import ContactForm from "../ContactForm";
import { Section } from "../UI/Primitives";

const channels = [
  { icon: FiMail, label: "Email", text: bio.email, href: `mailto:${bio.email}` },
  { icon: FaLinkedinIn, label: "LinkedIn", text: "avishek-roy-", href: bio.linkedin },
  { icon: FaGithub, label: "GitHub", text: "alpha101001", href: bio.github },
];

const Contact = () => (
  <Section
    id="Contact"
    title="Hiring a frontend engineer?"
    description="Tell me about the role or the product. Email and LinkedIn work just as well as the form."
  >
    <div className="grid gap-5 lg:grid-cols-[1fr_1.6fr] lg:items-start">
      <ul className="panel grid gap-1 rounded-card p-3 md:p-4">
        {channels.map(({ icon: Icon, label, text, href }) => (
          <li key={label}>
            <a
              href={href}
              className="flex min-h-14 items-center gap-4 rounded-xl px-3 transition-colors hover:bg-primary/10"
            >
              <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
              <span className="min-w-0">
                <span className="block text-sm text-subtle">{label}</span>
                <span className="block font-semibold wrap-anywhere">{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="panel rounded-card p-5 md:p-7">
        <ContactForm email={bio.email} />
      </div>
    </div>
  </Section>
);

export default Contact;
