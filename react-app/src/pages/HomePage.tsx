import { ProjectCard } from '../components/ProjectCard';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { featuredProjects } from '../data/projects';

export function HomePage() {
  return (
    <div className="home-page">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Featured Projects</h2>
          {featuredProjects.map((project) => <ProjectCard key={project.title} {...project} />)}
        </section>
        <section aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <p>My background is in industrial maintenance, and I’m now working toward a career in software development while studying at Ivy Tech. I bring a practical troubleshooting mindset to my web and Android projects: understanding the problem, working through possible solutions, and checking the result. These projects are where I put what I’m learning into practice and continue developing my approach.</p>
        </section>
      </main>
      <SiteFooter isProjectPage={false} />
    </div>
  );
}
