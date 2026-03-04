import { useState } from 'react';
import { motion } from 'motion/react';
import { Key, Shield, Bell, Clock, Smartphone, Eye, Accessibility, Check, AlertTriangle } from 'lucide-react';
import { Switch } from './ui/switch';
import { Button } from './ui/button';

interface PermissionItem {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  enabled: boolean;
  required: boolean;
}

export function Permission() {
  const [permissions, setPermissions] = useState<PermissionItem[]>([
    // 必要权限（置顶）
    {
      id: '7',
      name: '无障碍服务',
      description: '用于实现屏幕锁定功能，防止退出应用。无障碍服务可以检测当前应用状态，并在锁定期间阻止切换到其他应用。',
      icon: Accessibility,
      enabled: false,
      required: true,
    },
    {
      id: '2',
      name: '设备管理器权限',
      description: '用于强制锁定设备。开启后应用可以暂时禁用主页键、返回键等系统按键，确保锁定期间无法退出。',
      icon: Smartphone,
      enabled: false,
      required: true,
    },
    {
      id: '5',
      name: '应用列表访问权限',
      description: '用于获取已安装应用列表，以便在白名单功能中显示所有应用供选择。不会收集或上传任何应用信息。',
      icon: Key,
      enabled: false,
      required: true,
    },
    {
      id: '1',
      name: '使用情况统计权限',
      description: '用于统计各应用的使用时长，生成专注报告。可以查看每日、每周的应用使用时间分布。',
      icon: Shield,
      enabled: true,
      required: true,
    },
    // 可选权限
    {
      id: '3',
      name: '通知访问权限',
      description: '用于在锁定时隐藏干扰性通知，只允许重要通知显示。可以自定义哪些应用的通知可以穿透锁定。',
      icon: Bell,
      enabled: false,
      required: false,
    },
    {
      id: '4',
      name: '定时任务权限',
      description: '用于设置定时锁定任务，在指定时间自动进入锁定模式。可以设置重复周期和提醒。',
      icon: Clock,
      enabled: true,
      required: false,
    },
    {
      id: '6',
      name: '屏幕使用时间',
      description: '用于监控和限制特定应用的使用时间，帮助建立健康的使用习惯。',
      icon: Eye,
      enabled: false,
      required: false,
    },
  ]);

  const togglePermission = (id: string) => {
    setPermissions(permissions.map(p =>
      p.id === id ? { ...p, enabled: !p.enabled } : p
    ));
  };

  const getIconColor = (icon: React.ElementType, enabled: boolean, required: boolean) => {
    if (required && !enabled) {
      return 'from-amber-500 to-orange-600';
    }
    return enabled ? 'from-emerald-500 to-teal-600' : 'from-gray-400 to-gray-500';
  };

  const getBgColor = (enabled: boolean, required: boolean) => {
    if (required && !enabled) {
      return 'from-amber-50 to-orange-50';
    }
    return enabled ? 'from-emerald-50 to-teal-50' : 'from-gray-50 to-slate-50';
  };

  const requiredPermissionsCount = permissions.filter(p => p.required && !p.enabled).length;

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
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl mb-4 shadow-lg shadow-amber-500/30"
          >
            <Key className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">权限管理</h1>
          <p className="text-gray-500">管理应用所需权限</p>
        </div>

        {/* 警告提示 */}
        {requiredPermissionsCount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 mb-6 border-2 border-amber-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-amber-900 mb-1">需要设置权限</h3>
                <p className="text-sm text-amber-700">
                  还有 {requiredPermissionsCount} 个必要权限未开启，可能影响部分功能正常使用。
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* 必要权限 */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-600" />
            必要权限
            <span className="text-xs text-gray-500 font-normal">(需要开启以正常使用)</span>
          </h2>
          <div className="space-y-4">
            {permissions.filter(p => p.required).map((permission, index) => (
              <motion.div
                key={permission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${getBgColor(permission.enabled, permission.required)} rounded-2xl p-6 shadow-lg relative overflow-hidden`}
              >
                {/* 装饰圆圈 */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${getIconColor(permission.icon, permission.enabled, permission.required)} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <permission.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-gray-800">{permission.name}</h3>
                        <span className="px-2 py-0.5 bg-amber-500 text-white text-xs rounded-full">
                          必要
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{permission.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {permission.enabled && (
                      <Check className="w-5 h-5 text-emerald-600" />
                    )}
                    <Switch
                      checked={permission.enabled}
                      onCheckedChange={() => togglePermission(permission.id)}
                      disabled={permission.required && permission.enabled}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 可选权限 */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            可选权限
            <span className="text-xs text-gray-500 font-normal">(按需开启)</span>
          </h2>
          <div className="space-y-4">
            {permissions.filter(p => !p.required).map((permission, index) => (
              <motion.div
                key={permission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${getBgColor(permission.enabled, permission.required)} rounded-2xl p-6 shadow-lg relative overflow-hidden`}
              >
                {/* 装饰圆圈 */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${getIconColor(permission.icon, permission.enabled, permission.required)} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <permission.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-gray-800">{permission.name}</h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{permission.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {permission.enabled && (
                      <Check className="w-5 h-5 text-emerald-600" />
                    )}
                    <Switch
                      checked={permission.enabled}
                      onCheckedChange={() => togglePermission(permission.id)}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 底部按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            className="w-full h-16 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-2xl text-lg shadow-lg shadow-amber-500/30"
          >
            前往系统设置
          </Button>
          <p className="text-center text-gray-400 mt-4">
            部分权限需要在系统设置中手动开启
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
