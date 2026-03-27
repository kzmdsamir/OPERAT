'use client';

import { useState } from 'react';
import { Target, Clock, Zap, CheckCircle2, Circle } from 'lucide-react';

export function TodayCommand() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Ship the OPERAT AI Rewrite architecture', done: false },
    { id: 2, text: 'Record YouTube portfolio video for 3D UI', done: false },
    { id: 3, text: 'Review pipeline leads and send outreach', done: true },
  ]);

  const [mode, setMode] = useState<'DEEP_WORK' | 'SHALLOW_WORK' | 'RECOVERY'>('DEEP_WORK');

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
      {/* Background glow based on mode */}
      <div 
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 transition-colors duration-1000"
        style={{
          background: mode === 'DEEP_WORK' ? '#00E5FF' : mode === 'SHALLOW_WORK' ? '#F59E0B' : '#8B5CF6'
        }}
      />

      <div className="flex items-center justify-between mb-6 relative z-10">
        <h3 className="text-[12pt] font-black text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-cyan-400" /> Today Command
        </h3>
        
        {/* Mode Selector */}
        <select 
          value={mode}
          onChange={(e) => setMode(e.target.value as any)}
          className="bg-black/20 border border-white/10 rounded-lg px-2 py-1 text-[8pt] font-bold text-white uppercase tracking-wider outline-none focus:border-cyan-400/50"
        >
          <option value="DEEP_WORK">Deep Work</option>
          <option value="SHALLOW_WORK">Shallow Work</option>
          <option value="RECOVERY">Recovery</option>
        </select>
      </div>

      {/* Primary Focus Tracker */}
      <div className="bg-black/20 border border-white/5 rounded-2xl p-4 mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[8.5pt] font-black text-white/40 uppercase tracking-widest">Focus Session</span>
          <span className="text-[8.5pt] font-bold text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-md flex items-center gap-1">
            <Clock className="w-3 h-3" /> 00:00
          </span>
        </div>
        
        <button className="w-full py-2.5 bg-cyan-400/10 hover:bg-cyan-400/20 border border-cyan-400/20 text-cyan-400 rounded-xl text-[9pt] font-black uppercase tracking-wider transition-all">
          Start Focus Timer
        </button>
      </div>

      {/* Top 3 Tasks */}
      <div>
        <h4 className="text-[8.5pt] font-black text-white/40 uppercase tracking-widest mb-3 flex items-center gap-2">
          <Target className="w-3 h-3" /> The Daily 3 target
        </h4>
        <div className="space-y-2">
          {tasks.map(task => (
            <div 
              key={task.id} 
              onClick={() => toggleTask(task.id)}
              className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                task.done 
                  ? 'bg-emerald-400/5 border-emerald-400/10' 
                  : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {task.done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Circle className="w-4 h-4 text-white/20" />
                )}
              </div>
              <span className={`text-[9.5pt] leading-tight ${task.done ? 'text-white/30 line-through' : 'text-white/80 font-medium'}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
