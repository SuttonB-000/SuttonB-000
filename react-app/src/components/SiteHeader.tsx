import type { PageInfo } from '../types';

export function SiteHeader({ page }: { page?: PageInfo }) {
  if (page) {
    return (
      <header className="site-header project-header">
        <nav className="intro-links" aria-label="Portfolio navigation">
          <a href={`${import.meta.env.BASE_URL}index.html#projects`}>Back to featured projects</a>
        </nav>
        <h1>{page.title}</h1>
        <p>{page.summary}</p>
        {page.resourceLinks && page.resourceLinks.length > 0 && (
          <nav className="intro-links" aria-label="Project resources">
            {page.resourceLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
        )}
      </header>
    );
  }

  return (
    <header className="site-header">
      <h1>Sutton Bonte</h1>
      <p>Hi, I’m Sutton. I build web and Android apps. I bring a practical, troubleshooting-first approach to software development and am seeking a junior developer role.</p>
      <nav className="intro-links" aria-label="Quick links">
        <a href="https://github.com/SuttonB-000">GitHub</a>
        <a href={`${import.meta.env.BASE_URL}contact.html`}>Contact</a>
      </nav>
    </header>
  );
}
