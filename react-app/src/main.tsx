import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectPage } from './pages/ProjectPage';
import { ContactPage } from './pages/ContactPage';
import { moneyBagsPage, securePackagerPage, secretScannerPage } from './data/projects';
import './styles.css';

const projectPages = {
  '/projects/money-bags.html': moneyBagsPage,
  '/projects/secure-packager.html': securePackagerPage,
  '/projects/SecretScannerPy/SecretScanner.html': secretScannerPage,
};

function App() {
  const route = window.location.pathname.replace(/^\/SuttonB-000/, '') || '/';
  const projectPage = projectPages[route as keyof typeof projectPages];
  if (projectPage) return <ProjectPage project={projectPage} />;
  if (route === '/contact.html') return <ContactPage />;
  if (route === '/' || route === '/index.html') return <HomePage />;
  return <NotFoundPage />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
