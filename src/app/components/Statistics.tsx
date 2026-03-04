import { motion } from 'motion/react';
import { TrendingUp, Clock, Target, Award } from 'lucide-react';

export function Statistics() {
  // 模拟数据
  const totalMinutes = 2847; // 累计锁定时长（分钟）
  const todayMinutes = 125;
  const weekAverage = 183;
  const streak = 7; // 连续天数

  const stats = [
    {
      icon: Clock,
      label: '今日专注',
      value: todayMinutes,
      unit: '分钟',
      color: 'from-purple-500 to-indigo-600',
      bgColor: 'from-purple-50 to-indigo-50',
    },
    {
      icon: TrendingUp,
      label: '周平均',
      value: weekAverage,
      unit: '分钟',
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'from-blue-50 to-cyan-50',
    },
    {
      icon: Award,
      label: '连续天数',
      value: streak,
      unit: '天',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'from-amber-50 to-orange-50',
    },
  ];

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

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
            <Target className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">专注统计</h1>
          <p className="text-gray-500">记录每一刻的成长</p>
        </div>

        {/* 总时长卡片 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl shadow-2xl shadow-purple-500/30 p-8 mb-6 relative overflow-hidden"
        >
          {/* 装饰圆圈 */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />

          <div className="relative z-10">
            <p className="text-purple-100 text-sm mb-2">累计专注时长</p>
            <div className="flex items-baseline gap-2">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-6xl font-bold text-white"
              >
                {hours}
              </motion.span>
              <span className="text-2xl text-purple-100">小时</span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-6xl font-bold text-white"
              >
                {minutes}
              </motion.span>
              <span className="text-2xl text-purple-100">分</span>
            </div>
            <p className="text-purple-200 text-sm mt-4">
              = {totalMinutes.toLocaleString()} 分钟
            </p>
          </div>
        </motion.div>

        {/* 统计卡片网格 */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 shadow-lg relative overflow-hidden`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </span>
                    <span className="text-lg text-gray-500">{stat.unit}</span>
                  </div>
                </div>
                <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 进度提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-gray-700">每日目标</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(todayMinutes / 180) * 100}%` }}
              transition={{ delay: 0.9, duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
            />
          </div>
          <p className="text-xs text-gray-500">
            已完成 {todayMinutes}/180 分钟 ({Math.round((todayMinutes / 180) * 100)}%)
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
