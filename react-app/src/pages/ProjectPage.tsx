import type { ProjectPageData } from '../data/projects';
import { ProjectWriteup } from '../components/ProjectWriteup';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export function ProjectPage({ project }: { project: ProjectPageData }) {
  return (
    <div className={`project-page ${project.pageClass ?? ''}`.trim()}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader page={project} />
      <main id="main-content">
        <ProjectWriteup sections={project.sections} />
      </main>
      <SiteFooter isProjectPage />
    </div>
  );
}
