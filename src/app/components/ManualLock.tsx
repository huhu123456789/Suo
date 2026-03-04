import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Play, Edit3 } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';

export function ManualLock() {
  const [duration, setDuration] = useState(25);
  const [unit, setUnit] = useState<'minutes' | 'hours'>('minutes');
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [showInputDialog, setShowInputDialog] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleStart = () => {
    // 这里会跳转到锁定页面
    console.log(`开始锁定 ${duration} ${unit === 'minutes' ? '分钟' : '小时'}`);
  };

  const adjustDuration = (delta: number) => {
    setIsAdjusting(true);
    setDuration(Math.max(1, Math.min(unit === 'minutes' ? 120 : 12, duration + delta)));
    setTimeout(() => setIsAdjusting(false), 300);
  };

  const handleTimeClick = () => {
    setInputValue(duration.toString());
    setShowInputDialog(true);
  };

  const handleInputConfirm = () => {
    const value = parseInt(inputValue);
    const maxValue = unit === 'minutes' ? 120 : 12;
    
    if (!isNaN(value) && value >= 1 && value <= maxValue) {
      setDuration(value);
      setShowInputDialog(false);
    } else {
      // 显示错误提示或者不关闭对话框
      alert(`请输入1-${maxValue}之间的数字`);
    }
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        {/* 标题 */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl mb-4 shadow-lg shadow-purple-500/30"
          >
            <Lock className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">快速锁定</h1>
          <p className="text-gray-500">专注当下，远离干扰</p>
        </div>

        {/* 时间选择器 */}
        <div className="relative mb-12">
          <motion.div
            className="relative w-72 h-72 mx-auto"
            animate={{ scale: isAdjusting ? 1.05 : 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {/* 外圈装饰 */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="144"
                cy="144"
                r="130"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(duration / (unit === 'minutes' ? 120 : 12)) * 817} 817`}
                className="transition-all duration-300"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>

            {/* 内圈背景 */}
            <div 
              className="absolute inset-4 bg-white rounded-full shadow-2xl shadow-purple-500/20 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-50/50 transition-colors group"
              onClick={handleTimeClick}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${duration}-${unit}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="text-center relative"
                >
                  <div className="text-7xl font-bold bg-gradient-to-br from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    {duration}
                  </div>
                  <div className="text-gray-500 text-sm mt-2">
                    {unit === 'minutes' ? '分钟' : '小时'}
                  </div>
                  {/* 点击编辑提示 */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1 text-xs text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>点击输入</span>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* 加减按钮 */}
          <div className="absolute top-1/2 left-0 right-0 flex justify-between items-center px-4 -translate-y-1/2 pointer-events-none">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => adjustDuration(-1)}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-purple-600 transition-colors pointer-events-auto active:bg-purple-50"
            >
              <span className="text-3xl font-light">−</span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => adjustDuration(1)}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-purple-600 transition-colors pointer-events-auto active:bg-purple-50"
            >
              <span className="text-3xl font-light">+</span>
            </motion.button>
          </div>
        </div>

        {/* 单位切换 */}
        <div className="flex justify-center gap-3 mb-8">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setUnit('minutes');
              setDuration(25);
            }}
            className={`px-8 py-3 rounded-full font-medium transition-all ${
              unit === 'minutes'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            分钟
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setUnit('hours');
              setDuration(1);
            }}
            className={`px-8 py-3 rounded-full font-medium transition-all ${
              unit === 'hours'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            小时
          </motion.button>
        </div>

        {/* 开始按钮 */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handleStart}
            size="lg"
            className="w-full h-16 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-lg font-semibold rounded-2xl shadow-xl shadow-purple-500/30"
          >
            <Play className="w-6 h-6 mr-2 fill-white" />
            开始专注
          </Button>
        </motion.div>
      </motion.div>

      {/* 输入对话框 */}
      <Dialog open={showInputDialog} onOpenChange={setShowInputDialog}>
        <DialogContent className="max-w-sm mx-auto rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl">
              输入{unit === 'minutes' ? '分钟' : '小时'}数
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-gray-500">
              请输入一个有效的{unit === 'minutes' ? '分钟' : '小时'}数
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <Input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleInputConfirm();
                }
              }}
              placeholder={`1-${unit === 'minutes' ? '120' : '12'}`}
              className="text-center text-4xl h-20 border-2 border-purple-200 focus:border-purple-500 rounded-2xl"
              autoFocus
            />
            <p className="text-center text-sm text-gray-500 mt-3">
              范围：1-{unit === 'minutes' ? '120' : '12'} {unit === 'minutes' ? '分钟' : '小时'}
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowInputDialog(false)}
              className="flex-1 h-12 rounded-xl"
            >
              取消
            </Button>
            <Button
              onClick={handleInputConfirm}
              className="flex-1 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl"
            >
              确定
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}