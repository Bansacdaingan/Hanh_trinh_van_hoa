import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { trackWebsiteVisit } from './utils/trafficAnalytics';

const AdminAnalyticsPortal = lazy(() =>
  import('./components/AdminAnalyticsPortal').then((m) => ({
    default: m.AdminAnalyticsPortal
  }))
);

function detectAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/admin' || hash.startsWith('#/admin/') || hash === '#/quan-tri') {
    return true;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('admin') === '1';
}

export function RootRouter() {
  const [isAdminView, setIsAdminView] = useState<boolean>(() => detectAdminRoute());

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminView(detectAdminRoute());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (isAdminView) return;
    const timer = window.setTimeout(() => {
      void trackWebsiteVisit();
    }, 350);
    return () => window.clearTimeout(timer);
  }, [isAdminView]);

  const handleExitAdmin = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('admin');
    url.hash = '';
    window.history.replaceState(null, '', `${url.pathname}${url.search}`);
    setIsAdminView(false);
  }, []);

  if (isAdminView) {
    return (
      <ErrorBoundary>
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#141210] text-[#FBF9F5] flex items-center justify-center p-6">
              <p className="text-sm text-[#D6CEBE]">Đang mở khu vực quản trị...</p>
            </div>
          }
        >
          <AdminAnalyticsPortal onExitAdmin={handleExitAdmin} />
        </Suspense>
      </ErrorBoundary>
    );
  }

  return <App />;
}
