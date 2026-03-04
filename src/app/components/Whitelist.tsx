import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Plus, Trash2, Search, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Switch } from './ui/switch';

interface AppItem {
  id: string;
  name: string;
  packageName: string;
  icon: string;
  enabled: boolean;
}

export function Whitelist() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  
  // 模拟已安装的应用列表
  const [installedApps] = useState<AppItem[]>([
    { id: '1', name: '微信', packageName: 'com.tencent.mm', icon: '💬', enabled: false },
    { id: '2', name: 'QQ', packageName: 'com.tencent.mobileqq', icon: '🐧', enabled: false },
    { id: '3', name: '支付宝', packageName: 'com.eg.android.AlipayGphone', icon: '💳', enabled: false },
    { id: '4', name: '淘宝', packageName: 'com.taobao.taobao', icon: '🛒', enabled: false },
    { id: '5', name: '抖音', packageName: 'com.ss.android.ugc.aweme', icon: '🎵', enabled: false },
    { id: '6', name: '微博', packageName: 'com.sina.weibo', icon: '📱', enabled: false },
    { id: '7', name: '知乎', packageName: 'com.zhihu.android', icon: '📖', enabled: false },
    { id: '8', name: '哔哩哔哩', packageName: 'tv.danmaku.bili', icon: '📺', enabled: false },
    { id: '9', name: '网易云音乐', packageName: 'com.netease.cloudmusic', icon: '🎵', enabled: false },
    { id: '10', name: 'QQ 音乐', packageName: 'com.tencent.qqmusic', icon: '🎶', enabled: false },
    { id: '11', name: '美团', packageName: 'com.sankuai.meituan', icon: '🍔', enabled: false },
    { id: '12', name: '饿了么', packageName: 'me.ele', icon: '🍜', enabled: false },
    { id: '13', name: '滴滴出行', packageName: 'com.sdu.didi.psnger', icon: '🚗', enabled: false },
    { id: '14', name: '高德地图', packageName: 'com.autonavi.minimap', icon: '🗺️', enabled: false },
    { id: '15', name: '百度地图', packageName: 'com.baidu.BaiduMap', icon: '🧭', enabled: false },
  ]);

  const [whitelist, setWhitelist] = useState<AppItem[]>([
    { id: '101', name: '电话', packageName: 'com.android.dialer', icon: '📞', enabled: true },
    { id: '102', name: '短信', packageName: 'com.android.messaging', icon: '💬', enabled: true },
    { id: '103', name: '时钟', packageName: 'com.android.deskclock', icon: '⏰', enabled: true },
  ]);

  const toggleApp = (appId: string) => {
    // 从已安装应用中找到并添加到白名单
    const app = installedApps.find(a => a.id === appId);
    if (app) {
      const newApp = { ...app, enabled: true };
      if (!whitelist.find(w => w.id === appId)) {
        setWhitelist([...whitelist, newApp]);
      }
    }
  };

  const removeApp = (appId: string) => {
    setWhitelist(whitelist.filter(w => w.id !== appId));
  };

  const toggleWhitelistApp = (appId: string) => {
    setWhitelist(whitelist.map(app => 
      app.id === appId ? { ...app, enabled: !app.enabled } : app
    ));
  };

  const filteredApps = installedApps.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.packageName.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl mb-4 shadow-lg shadow-emerald-500/30"
          >
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">白名单管理</h1>
          <p className="text-gray-500">锁定时仍可使用的應用</p>
        </div>

        {/* 说明卡片 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 mb-6 border border-emerald-100"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">白名单说明</h3>
              <p className="text-sm text-gray-600">
                添加到白名单的应用在锁定期间仍可正常使用，建议添加电话、短信等必要应用。
              </p>
            </div>
          </div>
        </motion.div>

        {/* 搜索框 */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="搜索应用..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 h-12 rounded-xl border-2 border-gray-200 focus:border-emerald-500"
          />
        </div>

        {/* 白名单应用列表 */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Check className="w-5 h-5 text-emerald-600" />
            已添加的应用 ({whitelist.length})
          </h2>
          <div className="space-y-3">
            <AnimatePresence>
              {whitelist.map((app, index) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl p-4 shadow-lg flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{app.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{app.name}</h3>
                      <p className="text-xs text-gray-400">{app.packageName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={app.enabled}
                      onCheckedChange={() => toggleWhitelistApp(app.id)}
                    />
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeApp(app.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* 可添加的应用列表 */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-600" />
            可添加的应用
          </h2>
          <div className="space-y-3">
            {filteredApps.slice(0, 10).map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-4 shadow-md flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{app.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{app.name}</h3>
                    <p className="text-xs text-gray-400">{app.packageName}</p>
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleApp(app.id)}
                  disabled={whitelist.find(w => w.id === app.id) !== undefined}
                  className={`px-4 py-2 rounded-xl font-medium transition-all ${
                    whitelist.find(w => w.id === app.id)
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg'
                  }`}
                >
                  {whitelist.find(w => w.id === app.id) ? '已添加' : '添加'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
