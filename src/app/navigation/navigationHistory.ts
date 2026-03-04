type RouteLevel = 'root' | 'main' | 'sub' | 'temp';

interface RouteConfig {
  path: string;
  level: RouteLevel;
  parent?: string;
}

const routeConfigs: RouteConfig[] = [
  { path: '/', level: 'root', parent: undefined },
  { path: '/scheduled', level: 'main', parent: '/' },
  { path: '/settings', level: 'main', parent: '/' },
  { path: '/locked', level: 'sub', parent: '/' },
  { path: '/settings/statistics', level: 'temp', parent: '/settings' },
  { path: '/settings/whitelist', level: 'temp', parent: '/settings' },
  { path: '/settings/permission', level: 'temp', parent: '/settings' },
  { path: '/settings/about', level: 'temp', parent: '/settings' },
];

class NavigationHistoryManager {
  private logicalStack: string[] = [];
  private isNavigating = false;

  getCurrentPath(): string {
    return this.logicalStack[this.logicalStack.length - 1] || '/';
  }

  navigate(path: string): void {
    if (this.isNavigating) return;
    this.isNavigating = true;
    
    const targetConfig = routeConfigs.find(c => c.path === path);
    const currentPath = this.getCurrentPath();

    if (path === currentPath) {
      this.isNavigating = false;
      return;
    }

    if (!targetConfig) {
      if (!this.logicalStack.includes(path)) {
        this.logicalStack.push(path);
      }
      this.isNavigating = false;
      return;
    }

    if (targetConfig.level === 'root') {
      this.logicalStack = ['/'];
      this.isNavigating = false;
      return;
    }

    if (targetConfig.level === 'main') {
      this.logicalStack = ['/', path];
      this.isNavigating = false;
      return;
    }

    if (targetConfig.level === 'sub') {
      const rootIndex = this.logicalStack.indexOf('/');
      if (rootIndex !== -1) {
        this.logicalStack = this.logicalStack.slice(0, rootIndex + 1);
      }
      this.logicalStack.push(path);
      this.isNavigating = false;
      return;
    }

    if (targetConfig.level === 'temp') {
      const parentPath = targetConfig.parent || '/';
      
      const parentIndex = this.logicalStack.lastIndexOf(parentPath);
      if (parentIndex !== -1) {
        this.logicalStack = this.logicalStack.slice(0, parentIndex + 1);
      } else {
        this.logicalStack = ['/'];
      }
      this.logicalStack.push(path);
      this.isNavigating = false;
      return;
    }

    if (!this.logicalStack.includes(path)) {
      this.logicalStack.push(path);
    }
    this.isNavigating = false;
  }

  goBack(): string | undefined {
    if (this.isNavigating) return undefined;
    this.isNavigating = true;
    
    if (this.logicalStack.length <= 1) {
      this.isNavigating = false;
      return undefined;
    }
    
    this.logicalStack.pop();
    const result = this.logicalStack[this.logicalStack.length - 1];
    this.isNavigating = false;
    return result;
  }

  canGoBack(): boolean {
    return this.logicalStack.length > 1;
  }

  getLogicalStack(): string[] {
    return [...this.logicalStack];
  }

  reset(): void {
    this.logicalStack = ['/'];
    this.isNavigating = false;
  }
}

export const navigationHistory = new NavigationHistoryManager();

export function getRouteConfig(path: string): RouteConfig | undefined {
  return routeConfigs.find(c => c.path === path);
}
