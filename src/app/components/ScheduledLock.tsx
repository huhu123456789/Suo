import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarClock, Clock, X, Bell, Trash2, Edit, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { TimePicker } from './TimePicker';

interface Schedule {
  id: number;
  name: string;
  days: number[];
  startTime: string;
  endTime: string;
  enabled: boolean;
  countdown: number | null;
}

export function ScheduledLock() {
  const [schedules, setSchedules] = useState<Schedule[]>([
    {
      id: 1,
      name: '睡眠模式',
      days: [1, 2, 3, 4, 5],
      startTime: '22:00',
      endTime: '07:00',
      enabled: true,
      countdown: null,
    },
    {
      id: 2,
      name: '午休时间',
      days: [0, 1, 2, 3, 4, 5, 6],
      startTime: '13:00',
      endTime: '14:00',
      enabled: false,
      countdown: null,
    },
  ]);

  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    days: [] as number[],
    startTime: '',
    endTime: '',
  });

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const toggleSchedule = (id: number) => {
    setSchedules(schedules.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const deleteSchedule = (id: number) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const openAddDialog = () => {
    setEditingSchedule(null);
    setFormData({
      name: '',
      days: [],
      startTime: '22:00',
      endTime: '07:00',
    });
    setShowEditDialog(true);
  };

  const openEditDialog = (schedule: Schedule) => {
    setEditingSchedule(schedule);
    setFormData({
      name: schedule.name,
      days: schedule.days,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
    });
    setShowEditDialog(true);
  };

  const toggleDay = (day: number) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day].sort(),
    }));
  };

  const handleSave = () => {
    if (!formData.name.trim() || formData.days.length === 0) {
      alert('请填写定时名称并选择至少一天');
      return;
    }

    if (editingSchedule) {
      // 编辑现有定时
      setSchedules(schedules.map(s =>
        s.id === editingSchedule.id
          ? { ...s, ...formData }
          : s
      ));
    } else {
      // 添加新定时
      const newSchedule: Schedule = {
        id: Date.now(),
        ...formData,
        enabled: true,
        countdown: null,
      };
      setSchedules([...schedules, newSchedule]);
    }
    setShowEditDialog(false);
  };

  const cancelCountdown = (id: number) => {
    setSchedules(schedules.map(s => s.id === id ? { ...s, countdown: null } : s));
  };

  // 模拟倒计时（实际应用中会是真实倒计时）
  const mockCountdown = 125; // 125秒 = 2分5秒

  const selectAllDays = () => {
    setFormData(prev => ({ ...prev, days: [0, 1, 2, 3, 4, 5, 6] }));
  };

  const selectWorkdays = () => {
    setFormData(prev => ({ ...prev, days: [1, 2, 3, 4, 5] }));
  };

  const selectWeekend = () => {
    setFormData(prev => ({ ...prev, days: [0, 6] }));
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* 标题 */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-3xl mb-4 shadow-lg shadow-indigo-500/30"
          >
            <CalendarClock className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">定时锁定</h1>
          <p className="text-gray-500">养成规律作息习惯</p>
        </div>

        {/* 定时列表 */}
        <div className="space-y-4 mb-6">
          <AnimatePresence>
            {schedules.map((schedule, index) => (
              <motion.div
                key={schedule.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-lg p-6 relative overflow-hidden"
              >
                {/* 渐变装饰条 */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-blue-500" />

                {/* 开关和操作按钮 */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-indigo-600" />
                    <span className="font-semibold text-gray-800">{schedule.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => openEditDialog(schedule)}
                      className="p-2 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4 text-indigo-600" />
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => deleteSchedule(schedule.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </motion.button>
                    <Switch
                      checked={schedule.enabled}
                      onCheckedChange={() => toggleSchedule(schedule.id)}
                    />
                  </div>
                </div>

                {/* 时间显示 */}
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                    {schedule.startTime}
                  </span>
                  <span className="text-gray-400">至</span>
                  <span className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                    {schedule.endTime}
                  </span>
                </div>

                {/* 重复日期 */}
                <div className="flex gap-2 mb-4">
                  {weekDays.map((day, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all ${
                        schedule.days.includes(i)
                          ? 'bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* 倒计时警告（当还有2分钟时显示） */}
                <AnimatePresence>
                  {schedule.enabled && mockCountdown <= 120 && index === 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Bell className="w-5 h-5 text-amber-600 animate-pulse" />
                          <div>
                            <p className="text-sm font-semibold text-amber-900">即将锁定</p>
                            <p className="text-2xl font-bold text-amber-600">
                              {Math.floor(mockCountdown / 60)}:{(mockCountdown % 60).toString().padStart(2, '0')}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => cancelCountdown(schedule.id)}
                          className="border-amber-300 text-amber-700 hover:bg-amber-100"
                        >
                          <X className="w-4 h-4 mr-1" />
                          取消
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* 空状态 */}
          {schedules.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <CalendarClock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400">暂无定时任务</p>
              <p className="text-sm text-gray-300 mt-2">点击下方按钮添加</p>
            </motion.div>
          )}
        </div>

        {/* 添加按钮 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={openAddDialog}
            className="w-full h-16 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white rounded-2xl text-lg shadow-lg shadow-indigo-500/30"
          >
            <Plus className="w-6 h-6 mr-2" />
            添加定时
          </Button>
        </motion.div>
      </motion.div>

      {/* 添加/编辑对话框 */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-md mx-auto rounded-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl">
              {editingSchedule ? '编辑定时' : '添加定时'}
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-gray-500">
              设置定时锁定的时间和重复日期
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* 定时名称 */}
            <div>
              <Label className="text-sm font-semibold text-gray-700 mb-2 block">
                定时名称
              </Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="例如：睡眠模式"
                className="h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-500"
              />
            </div>

            {/* 开始时间 */}
            <div>
              <Label className="text-sm font-semibold text-gray-700 mb-2 block">
                开始时间
              </Label>
              <TimePicker
                value={formData.startTime}
                onChange={(time) => setFormData({ ...formData, startTime: time })}
                label="选择开始时间"
              />
            </div>

            {/* 结束时间 */}
            <div>
              <Label className="text-sm font-semibold text-gray-700 mb-2 block">
                结束时间
              </Label>
              <TimePicker
                value={formData.endTime}
                onChange={(time) => setFormData({ ...formData, endTime: time })}
                label="选择结束时间"
              />
            </div>

            {/* 重复日期 */}
            <div>
              <Label className="text-sm font-semibold text-gray-700 mb-2 block">
                重复
              </Label>
              
              {/* 快捷选择 */}
              <div className="flex gap-2 mb-3">
                <button
                  onClick={selectAllDays}
                  className="px-3 py-1.5 text-xs bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors"
                >
                  每天
                </button>
                <button
                  onClick={selectWorkdays}
                  className="px-3 py-1.5 text-xs bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors"
                >
                  工作日
                </button>
                <button
                  onClick={selectWeekend}
                  className="px-3 py-1.5 text-xs bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors"
                >
                  周末
                </button>
              </div>

              {/* 周几选择 */}
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map((day, i) => (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleDay(i)}
                    className={`h-12 rounded-xl font-medium text-sm transition-all ${
                      formData.days.includes(i)
                        ? 'bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {day}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setShowEditDialog(false)}
              className="flex-1 h-12 rounded-xl"
            >
              取消
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white rounded-xl"
            >
              保存
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}