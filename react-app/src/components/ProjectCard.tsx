import type { ResourceLink } from '../types';

type ProjectCardProps = {
  title: string;
  description: string;
  status?: string;
  contribution?: string;
  features?: string[];
  limitations?: string;
  links: ResourceLink[];
};

export function ProjectCard({ title, description, status, contribution, features, limitations, links }: ProjectCardProps) {
  return (
    <article className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      {status && <p><strong>Status:</strong> {status}</p>}
      {contribution && <p><strong>My contribution:</strong> {contribution}</p>}
      {features && features.length > 0 && (
        <>
          <h4>Features:</h4>
          <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </>
      )}
      {limitations && <p><strong>Current limitations:</strong> {limitations}</p>}
      <nav className="card-links" aria-label={`${title} links`}>
        {links.map((link) => <a key={`${link.label}-${link.href}`} href={link.href}>{link.label}</a>)}
      </nav>
    </article>
  );
}
