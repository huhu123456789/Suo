import { motion } from 'motion/react';
import { Settings as SettingsIcon, BarChart3, Shield, Key, Info, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { navigationHistory } from '../navigation/navigationHistory';

export function Settings() {
  const navigate = useNavigate();
  
  const settingsItems = [
    {
      icon: BarChart3,
      label: '专注统计',
      description: '查看你的专注数据',
      color: 'from-purple-500 to-indigo-600',
      bgColor: 'from-purple-50 to-indigo-50',
      path: '/settings/statistics',
    },
    {
      icon: Shield,
      label: '白名单管理',
      description: '设置锁定时可用的应用',
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'from-emerald-50 to-teal-50',
      path: '/settings/whitelist',
    },
    {
      icon: Key,
      label: '权限管理',
      description: '管理应用权限设置',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'from-amber-50 to-orange-50',
      path: '/settings/permission',
    },
    {
      icon: Info,
      label: '关于',
      description: '了解我们的故事',
      color: 'from-pink-500 to-rose-600',
      bgColor: 'from-pink-50 to-rose-50',
      path: '/settings/about',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-6rem)] px-6 pt-8 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md mx-auto"
      >
        {/* 标题 */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl mb-4 shadow-lg shadow-violet-500/30"
          >
            <SettingsIcon className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">设置</h1>
          <p className="text-gray-500">个性化你的专注体验</p>
        </div>

        {/* 设置列表 */}
        <div className="space-y-4">
          {settingsItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => {
                navigationHistory.navigate(item.path);
                navigate(item.path);
              }}
              className={`bg-gradient-to-br ${item.bgColor} rounded-2xl p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all relative overflow-hidden group`}
            >
              {/* 装饰圆圈 */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform" />
              
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{item.label}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* 版本信息 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-400">专注应用 v1.0.0</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
