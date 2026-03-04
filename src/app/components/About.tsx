import { motion } from 'motion/react';
import { Heart, Shield, Clock, Users, Github, Mail } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Clock,
      title: '专注锁定',
      description: '帮助用户远离手机干扰，保持专注',
    },
    {
      icon: Shield,
      title: '白名单管理',
      description: '锁定时仍可使用必要应用',
    },
    {
      icon: Users,
      title: '数据统计',
      description: '记录专注时长，见证成长',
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
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl mb-4 shadow-lg shadow-pink-500/30"
          >
            <Heart className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">关于</h1>
          <p className="text-gray-500">了解我们的故事</p>
        </div>

        {/* 应用信息卡片 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 mb-6 border border-pink-100"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">专注应用</h2>
            <p className="text-pink-600 font-semibold mb-4">v1.0.0</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              专注应用是一款帮助用户远离手机干扰、提升专注力的工具。<br />
              通过锁定手机、设置白名单等功能，<br />
              让你在学习和工作时保持专注，提高效率。
            </p>
          </div>
        </motion.div>

        {/* 核心功能 */}
        <div className="space-y-4 mb-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 开发团队 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-6 shadow-lg mb-6"
        >
          <h3 className="font-semibold text-gray-800 mb-4 text-center">联系我们</h3>
          <div className="space-y-3">
            <a
              href="#"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Github className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">GitHub</span>
            </a>
            <a
              href="mailto:support@example.com"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Mail className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">support@example.com</span>
            </a>
          </div>
        </motion.div>

        {/* 版权信息 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <p className="text-sm text-gray-400 mb-2">
            © 2024 专注应用。All rights reserved.
          </p>
          <p className="text-xs text-gray-300">
            Made with ❤️ for better focus
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
