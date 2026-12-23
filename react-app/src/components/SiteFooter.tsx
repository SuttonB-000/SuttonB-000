export function SiteFooter({ isProjectPage }: { isProjectPage: boolean }) {
  return (
    <footer className="site-footer">
      <h2>My Links</h2>
      <a className="github-link" href="https://github.com/SuttonB-000" aria-label="GitHub profile">
        <img src={`${import.meta.env.BASE_URL}assets/github_icon.png`} alt="" width="32" height="32" />
      </a>
      {isProjectPage && (
        <nav className="project-return" aria-label="Return navigation">
          <a href={`${import.meta.env.BASE_URL}index.html#projects`}>Back to featured projects</a>
        </nav>
      )}
    </footer>
  );
}
