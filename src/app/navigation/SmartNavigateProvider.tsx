import { createContext, useContext, ReactNode, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { navigationHistory, getRouteConfig } from './navigationHistory';

interface SmartNavigateContextType {
  smartNavigate: (path: string) => void;
  goBack: () => boolean;
  canGoBack: () => boolean;
  currentPath: string;
}

const SmartNavigateContext = createContext<SmartNavigateContextType | null>(null);

export function SmartNavigateProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    navigationHistory.navigate(location.pathname);
  }, [location.pathname]);

  const smartNavigate = useCallback((path: string) => {
    navigationHistory.navigate(path);
    navigate(path);
  }, [navigate]);

  const goBack = useCallback(() => {
    const previousPath = navigationHistory.goBack();
    if (previousPath) {
      navigate(previousPath);
      return true;
    }
    return false;
  }, [navigate]);

  const canGoBack = useCallback(() => {
    return navigationHistory.canGoBack();
  }, []);

  return (
    <SmartNavigateContext.Provider value={{ smartNavigate, goBack, canGoBack, currentPath: location.pathname }}>
      {children}
    </SmartNavigateContext.Provider>
  );
}

export function useSmartNavigate() {
  const context = useContext(SmartNavigateContext);
  if (!context) {
    throw new Error('useSmartNavigate must be used within SmartNavigateProvider');
  }
  return context;
}

export { navigationHistory, getRouteConfig };
