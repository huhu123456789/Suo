import { useEffect, useRef } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { BottomNav } from "./BottomNav";
import { navigationHistory } from "../navigation/navigationHistory";

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      navigationHistory.reset();
      navigationHistory.navigate(location.pathname);
      return;
    }
  }, []);

  useEffect(() => {
    const handleBackButton = (e: PopStateEvent) => {
      e.preventDefault();
      
      if (navigationHistory.canGoBack()) {
        const previousPath = navigationHistory.goBack();
        if (previousPath) {
          navigate(previousPath, { replace: true });
          return;
        }
      }
      
      if (window.location.hash !== '#/') {
        navigate('/', { replace: true });
        navigationHistory.reset();
        return;
      }
      
      if (window.history.length > 1) {
        window.history.back();
      }
    };

    window.history.pushState(null, '', window.location.href);
    window.addEventListener('popstate', handleBackButton);

    return () => {
      window.removeEventListener('popstate', handleBackButton);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="max-w-md mx-auto min-h-screen relative pb-24">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
