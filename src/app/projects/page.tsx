import { Section } from "../_components/section";
import Link from "next/link";

const projects = [
  {
    title: "google calendar from the terminal",
    description:
      "natural language calendar manager using the google calendar api. add, delete, and view events without leaving the shell.",
    href: "https://github.com/dkoh2018/TerminalGoogleCal",
    label: "source",
  },
  {
    title: "used car listings",
    description:
      "personal scraper over cars.com for comparing listings in one view. not a product.",
    href: "http://shopcars.streamlit.app/",
    label: "open",
  },
  {
    title: "ammunition prices",
    description:
      "same idea against ammoseek.com — pull prices into one place.",
    href: "https://shopammo.streamlit.app",
    label: "open",
  },
];

export default function Projects() {
  return (
    <Section title="projects">
      <div className="flex flex-col">
        <Link href="/" className="text-miami-blue underline mb-8">
          back to main
        </Link>
        <div className="flex flex-col gap-10 mt-4">
          {projects.map((project) => (
            <article key={project.title}>
              <h2 className="text-lg font-semibold mb-2">{project.title}</h2>
              <p className="mb-3">{project.description}</p>
              <Link
                href={project.href}
                className="text-sm underline text-miami-blue"
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.label}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
