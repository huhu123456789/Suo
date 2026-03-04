import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

export function TimePicker({ value, onChange, label }: TimePickerProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [hour, setHour] = useState('00');
  const [minute, setMinute] = useState('00');

  useEffect(() => {
    if (value) {
      const [h, m] = value.split(':');
      setHour(h);
      setMinute(m);
    }
  }, [value]);

  const handleConfirm = () => {
    onChange(`${hour}:${minute}`);
    setShowPicker(false);
  };

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  return (
    <>
      <div
        onClick={() => setShowPicker(true)}
        className="h-12 px-4 rounded-xl border-2 border-gray-200 hover:border-indigo-300 transition-colors cursor-pointer flex items-center justify-between bg-white group"
      >
        <span className={value ? 'text-gray-900' : 'text-gray-400'}>
          {value || '选择时间'}
        </span>
        <Clock className="w-5 h-5 text-gray-400 group-hover:text-indigo-500 transition-colors" />
      </div>

      <Dialog open={showPicker} onOpenChange={setShowPicker}>
        <DialogContent className="max-w-sm mx-auto rounded-3xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-800">
              {label || '选择时间'}
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-500">
              请选择一个时间
            </DialogDescription>
          </DialogHeader>

          {/* 时间选择器 */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {/* 小时选择 */}
            <TimeScrollPicker
              value={hour}
              onChange={setHour}
              options={hours}
            />

            <span className="text-3xl font-bold text-gray-400">:</span>

            {/* 分钟选择 */}
            <TimeScrollPicker
              value={minute}
              onChange={setMinute}
              options={minutes}
            />
          </div>

          {/* 按钮 */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowPicker(false)}
              className="flex-1 h-12 rounded-xl"
            >
              取消
            </Button>
            <Button
              onClick={handleConfirm}
              className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white rounded-xl"
            >
              确定
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

interface TimeScrollPickerProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

function TimeScrollPicker({ value, onChange, options }: TimeScrollPickerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // 初始化滚动到当前值
    const index = options.indexOf(value);
    if (scrollRef.current && index !== -1) {
      scrollRef.current.scrollTop = index * 48;
    }
  }, [value, options]);

  const handleScroll = () => {
    setIsScrolling(true);
    
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }

    scrollTimerRef.current = setTimeout(() => {
      setIsScrolling(false);
      
      if (scrollRef.current) {
        const scrollTop = scrollRef.current.scrollTop;
        const index = Math.round(scrollTop / 48);
        const clampedIndex = Math.max(0, Math.min(index, options.length - 1));
        
        // 平滑滚动到最近的项
        scrollRef.current.scrollTo({
          top: clampedIndex * 48,
          behavior: 'smooth',
        });
        
        onChange(options[clampedIndex]);
      }
    }, 150);
  };

  return (
    <div className="relative">
      {/* 选中指示器 */}
      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-12 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-xl pointer-events-none z-10 border-2 border-indigo-200" />
      
      {/* 渐变遮罩 */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white to-transparent pointer-events-none z-20" />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none z-20" />

      {/* 滚动容器 */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-[240px] overflow-y-scroll scrollbar-hide relative py-24"
        style={{
          scrollSnapType: 'y mandatory',
        }}
      >
        {options.map((option, index) => {
          const isSelected = option === value && !isScrolling;
          return (
            <motion.div
              key={option}
              onClick={() => {
                onChange(option);
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({
                    top: index * 48,
                    behavior: 'smooth',
                  });
                }
              }}
              className="h-12 flex items-center justify-center cursor-pointer transition-all"
              style={{
                scrollSnapAlign: 'center',
              }}
            >
              <motion.span
                animate={{
                  scale: isSelected ? 1.2 : 1,
                  fontWeight: isSelected ? 700 : 400,
                }}
                className={`text-2xl transition-colors ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent'
                    : 'text-gray-400'
                }`}
              >
                {option}
              </motion.span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}