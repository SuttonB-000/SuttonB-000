import type { WriteupSection } from '../types';

export function ProjectWriteup({ sections }: { sections: WriteupSection[] }) {
  return (
    <article className="project-writeup" aria-label="Project write-up">
      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
          <h2 id={`${section.id}-heading`}>{section.title}</h2>
          {section.content}
        </section>
      ))}
    </article>
  );
}
