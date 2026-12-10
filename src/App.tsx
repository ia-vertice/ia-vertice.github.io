import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { DownloadPage } from './pages/DownloadPage';

type AppRoute = '/' | '/download';

function resolveCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') {
    return '/';
  }
  const pathname = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  if (
    pathname.endsWith('/download') ||
    pathname.endsWith('/download/') ||
    hash === '#/download' ||
    hash === '#download'
  ) {
    return '/download';
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveCurrentRoute());

  useEffect(() => {
    const syncRoute = () => {
      setRoute(resolveCurrentRoute());
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleNavigate = (targetPath: AppRoute, anchorId?: string) => {
    if (typeof window !== 'undefined') {
      try {
        window.history.pushState({}, '', targetPath);
      } catch {
        window.location.hash = targetPath === '/download' ? '#/download' : '';
      }
    }
    setRoute(targetPath);

    if (targetPath === '/' && anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-[#0F172A]">
      <Navbar currentPath={route} onNavigate={handleNavigate} />
      <div className="flex-1">
        {route === '/' ? (
          <LandingPage onNavigate={handleNavigate} />
        ) : (
          <DownloadPage onNavigate={handleNavigate} />
        )}
      </div>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
