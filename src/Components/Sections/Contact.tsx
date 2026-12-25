import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { bio } from "@/Data/Constant";
import ContactForm from "../ContactForm";
import CopyEmail from "../CopyEmail";
import TimeOverlap from "../TimeOverlap";
import { Section } from "../UI/Primitives";

const channels = [
  { icon: FiMail, label: "Email", text: bio.email, href: `mailto:${bio.email}`, canCopy: true },
  { icon: FaLinkedinIn, label: "LinkedIn", text: "avishek-roy-", href: bio.linkedin },
  { icon: FaGithub, label: "GitHub", text: "alpha101001", href: bio.github },
];

const Contact = () => (
  <Section
    id="Contact"
    title="Hiring, or need a website fast?"
    description="Tell me about the role or the website. Email and LinkedIn work just as well as the form."
  >
    <div className="grid gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <ul className="divide-y divide-line border-y border-line">
          {channels.map(({ icon: Icon, label, text, href, canCopy }) => (
            <li key={label} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2">
              <a
                href={href}
                className="group flex min-h-14 min-w-0 flex-1 items-center gap-4 rounded-control"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                <span className="min-w-0 leading-snug">
                  <span className="block text-sm text-subtle">{label}</span>{" "}
                  <span className="block font-semibold wrap-anywhere transition-colors group-hover:text-primary">
                    {text}
                  </span>
                </span>
              </a>
              {canCopy && <CopyEmail email={bio.email} />}
            </li>
          ))}
        </ul>
        <div className="mt-7 md:mt-9">
          <TimeOverlap location={`${bio.location} (${bio.timeZone})`} />
        </div>
      </div>
      <div className="panel rounded-panel p-5 sm:p-8">
        <ContactForm email={bio.email} />
      </div>
    </div>
  </Section>
);

export default Contact;
