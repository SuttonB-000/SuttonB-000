import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export function NotFoundPage() {
  return (
    <div className="home-page not-found-page">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <section aria-labelledby="not-found-heading">
          <h2 id="not-found-heading">Page not found</h2>
          <p>The page you’re looking for doesn’t exist or may have moved.</p>
          <p><a href={`${import.meta.env.BASE_URL}index.html`}>Return to the portfolio homepage</a></p>
        </section>
      </main>
      <SiteFooter isProjectPage={false} />
    </div>
  );
}
