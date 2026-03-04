import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock } from 'lucide-react';

export function Locked() {
  const [remainingSeconds, setRemainingSeconds] = useState(1500); // 25分钟 = 1500秒
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setRemainingSeconds(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  const progress = (remainingSeconds / 1500) * 100;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 flex items-center justify-center overflow-hidden">
      {/* 背景装饰动画 */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 w-full max-w-md px-8">
        {/* 锁定图标 */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 1 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full blur-xl opacity-50"
              style={{ width: '120px', height: '120px', margin: '-10px' }}
            />
            <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
              <Lock className="w-12 h-12 text-indigo-600" />
            </div>
          </div>
        </motion.div>

        {/* 倒计时显示 */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/80 text-lg mb-6"
          >
            专注进行中
          </motion.p>

          <div className="flex justify-center gap-4 mb-8">
            <AnimatePresence mode="wait">
              {hours > 0 && (
                <TimeUnit key="hours" value={hours} label="小时" />
              )}
              <TimeUnit key="minutes" value={minutes} label="分钟" />
              <TimeUnit key="seconds" value={seconds} label="秒" />
            </AnimatePresence>
          </div>

          {/* 进度环 */}
          <div className="relative w-64 h-64 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90">
              {/* 背景圆 */}
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="8"
              />
              {/* 进度圆 */}
              <motion.circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ strokeDasharray: '0 753' }}
                animate={{ strokeDasharray: `${(progress / 100) * 753} 753` }}
                transition={{ duration: 0.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <motion.p
                  key={Math.floor(remainingSeconds / 60)}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-white text-6xl font-bold"
                >
                  {Math.floor(remainingSeconds / 60)}
                </motion.p>
                <p className="text-white/60 text-sm">分钟剩余</p>
              </div>
            </div>
          </div>
        </div>

        {/* 当前时间和日期 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <motion.p
            key={currentTime.toLocaleTimeString('zh-CN')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white text-5xl font-light mb-2"
          >
            {currentTime.toLocaleTimeString('zh-CN', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </motion.p>
          <p className="text-white/60 text-lg">
            {currentTime.toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long',
            })}
          </p>
        </motion.div>

        {/* 励志文案 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-white/40 text-center text-sm mt-12"
        >
          保持专注，远离手机干扰
        </motion.p>
      </div>
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 min-w-[100px]"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={value}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="text-white text-5xl font-bold"
        >
          {value.toString().padStart(2, '0')}
        </motion.p>
      </AnimatePresence>
      <p className="text-white/60 text-sm mt-1">{label}</p>
    </motion.div>
  );
}
