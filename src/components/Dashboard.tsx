import { motion } from 'motion/react';
import { Wifi, WifiOff, Sun, Bluetooth, Volume2, CheckCircle2, Circle, Trash2, Plus } from 'lucide-react';
import { DeviceState, Task } from '../types';
import { cn } from '../lib/utils';
import { useState } from 'react';

interface DeviceControlsProps {
  deviceState: DeviceState;
}

export function DeviceControls({ deviceState }: DeviceControlsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
        <div className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center border",
          deviceState.wifi ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-red-500/20 border-red-500/40 text-red-400"
        )}>
          {deviceState.wifi ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase text-white/40">Wi-Fi</span>
          <span className="text-xs font-medium text-white">{deviceState.wifi ? 'Connected' : 'Disconnected'}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-yellow-500/20 border-yellow-500/40 text-yellow-400">
          <Sun className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase text-white/40">Brightness</span>
          <span className="text-xs font-medium text-white">{deviceState.brightness}%</span>
        </div>
      </div>

      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
        <div className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center border",
          deviceState.bluetooth ? "bg-blue-500/20 border-blue-500/40 text-blue-400" : "bg-white/5 border-white/10 text-white/20"
        )}>
          <Bluetooth className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase text-white/40">Bluetooth</span>
          <span className="text-xs font-medium text-white">{deviceState.bluetooth ? 'Active' : 'Inactive'}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-purple-500/20 border-purple-500/40 text-purple-400">
          <Volume2 className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono uppercase text-white/40">Volume</span>
          <span className="text-xs font-medium text-white">{deviceState.volume}%</span>
        </div>
      </div>
    </div>
  );
}

interface TaskDashboardProps {
  tasks: Task[];
  onAddTask: (title: string, priority: 'low' | 'medium' | 'high') => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskDashboard({ tasks, onAddTask, onToggleTask, onDeleteTask }: TaskDashboardProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle, 'medium');
      setNewTaskTitle('');
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md h-full overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-cyan-400 flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
          </div>
          <h3 className="text-sm font-mono uppercase tracking-widest text-white/80">Task Matrix</h3>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full">
          {tasks.filter(t => !t.completed).length} Pending
        </span>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Add new task..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all"
        />
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-cyan-400 hover:text-cyan-300">
          <Plus className="w-4 h-4" />
        </button>
      </form>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-hide">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full opacity-20 py-8">
            <CheckCircle2 className="w-12 h-12 mb-2" />
            <p className="text-xs font-mono uppercase tracking-tighter">No active tasks</p>
          </div>
        ) : (
          tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "group flex items-center gap-3 p-3 rounded-xl border transition-all",
                task.completed ? "bg-white/5 border-white/5 opacity-50" : "bg-white/5 border-white/10 hover:border-white/20"
              )}
            >
              <button onClick={() => onToggleTask(task.id)} className="shrink-0">
                {task.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                ) : (
                  <Circle className="w-4 h-4 text-white/20 group-hover:text-cyan-400" />
                )}
              </button>
              <span className={cn(
                "flex-1 text-xs transition-all",
                task.completed ? "line-through text-white/40" : "text-white/80"
              )}>
                {task.title}
              </span>
              <button 
                onClick={() => onDeleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-white/20 hover:text-red-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
