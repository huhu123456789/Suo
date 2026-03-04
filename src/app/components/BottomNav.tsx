import { useNavigate, useLocation } from 'react-router';
import { Clock, CalendarClock, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import { navigationHistory } from '../navigation/navigationHistory';

export function BottomNav() {
  const navigate = useNavigate();
  const currentLocation = useLocation();
  
  const navItems = [
    { to: '/', icon: Clock, label: '快速锁定' },
    { to: '/scheduled', icon: CalendarClock, label: '定时锁定' },
    { to: '/settings', icon: Settings, label: '设置' },
  ];

  const handleNavClick = (path: string) => {
    if (currentLocation.pathname !== path) {
      navigationHistory.navigate(path);
      navigate(path);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-200/50 safe-area-inset-bottom">
      <div className="max-w-md mx-auto flex justify-around items-center h-20">
        {navItems.map((item) => {
          const isActive = currentLocation.pathname === item.to || (item.to === '/' && currentLocation.pathname === '/');
          return (
            <button
              key={item.to}
              onClick={() => handleNavClick(item.to)}
              className={`flex flex-col items-center justify-center gap-1 px-6 py-2 relative transition-colors ${
                isActive ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-purple-50 rounded-2xl"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <item.icon className="w-6 h-6 relative z-10" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs font-medium relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
