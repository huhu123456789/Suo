import { useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { navigationHistory } from './navigationHistory';

export function useSmartNavigate() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    navigationHistory.navigate(location.pathname);
  }, [location.pathname]);

  const smartNavigate = useCallback((path: string) => {
    navigationHistory.navigate(path);
    navigate(path);
  }, [navigate]);

  const smartGoBack = useCallback(() => {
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

  return { smartNavigate, smartGoBack, canGoBack };
}

export { navigationHistory };
