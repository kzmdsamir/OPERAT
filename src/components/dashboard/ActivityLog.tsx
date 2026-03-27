'use client';

import { useState, useEffect } from 'react';
import { Category, CATEGORY_CONFIG, TYPE_LABELS } from '@/types';
import { Plus, Loader2, CheckCircle2 } from 'lucide-react';

interface ActivityLogProps {
  category: Category;
  onSuccess?: () => void;
}

export function ActivityLog({ category, onSuccess }: ActivityLogProps) {
  const [types, setTypes] = useState<string[]>([]);
  const [type, setType] = useState('');
  const [value, setValue] = useState(0);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  
  useEffect(() => {
    async function loadTypes() {
      if (category === 'general') return;
      try {
        const res = await fetch(`/api/kpi-targets?domain=${category}`);
        const json = await res.json();
        
        // Dynamic fetch fallback to static dictionary
        if (json.data && json.data.length > 0) {
          setTypes(json.data.map((kpi: any) => kpi.metric_name));
        } else {
          const fallbackTypes = TYPE_LABELS[category] || {};
          setTypes(Object.values(fallbackTypes));
        }
      } catch (err) {
        console.error('Failed to load activity types:', err);
        const fallbackTypes = TYPE_LABELS[category] || {};
        setTypes(Object.values(fallbackTypes));
      }
    }
    loadTypes();
  }, [category]);

  const config = CATEGORY_CONFIG[category];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!type) return;
    setLoading(true);

    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          type,
          value,
          notes,
          date: new Date().toISOString().split('T')[0]
        })
      });

      if (res.ok) {
        setDone(true);
        setTimeout(() => {
          setDone(false);
          setType('');
          setValue(0);
          setNotes('');
          if (onSuccess) onSuccess();
        }, 2000);
      } else {
        const errData = await res.json();
        alert(errData.error || 'Failed to save activity');
      }
    } catch (err) {
      console.error('Failed to log activity:', err);
    } finally {
      setLoading(false);
    }
  };

  if (category === 'general') return null; // Overview doesn't have a log form by default

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.06)] rounded-3xl p-6 h-full flex flex-col justify-center">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[16pt]" style={{ backgroundColor: `${config.color}20` }}>
          {config.icon}
        </div>
        <div>
          <h2 className="text-[12pt] font-black text-white">Log {config.label} Activity</h2>
          <p className="text-[8pt] text-white/30 font-medium lowercase">Update your status and metrics</p>
        </div>
      </div>

      {done ? (
        <div className="flex flex-col items-center justify-center py-8 animate-in fade-in zoom-in duration-300">
          <CheckCircle2 className="w-12 h-12 text-[#10B981] mb-2" />
          <span className="text-[10pt] font-black text-white">Activity Logged!</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[7.5pt] font-bold text-white/30 uppercase tracking-widest ml-1">Type</label>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
                className="w-full bg-[rgba(11,15,26,0.6)] border border-white/5 rounded-xl px-4 py-3 text-[9pt] text-white outline-none focus:border-cyan-400/50 transition-all font-bold"
              >
                <option value="">Select Type</option>
                {types.map((val) => (
                  <option key={val} value={val}>{val}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[7.5pt] font-bold text-white/30 uppercase tracking-widest ml-1">Value</label>
              <input 
                type="number"
                value={value}
                onChange={(e) => setValue(parseFloat(e.target.value))}
                className="w-full bg-[rgba(11,15,26,0.6)] border border-white/5 rounded-xl px-4 py-3 text-[9pt] text-white outline-none focus:border-cyan-400/50 transition-all font-bold"
                placeholder="0"
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="text-[7.5pt] font-bold text-white/30 uppercase tracking-widest ml-1">Notes / Achievements</label>
            <input 
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[rgba(11,15,26,0.6)] border border-white/5 rounded-xl px-4 py-3 text-[9pt] text-white outline-none focus:border-cyan-400/50 transition-all font-bold"
              placeholder="What did you accomplish?"
            />
          </div>

          <button 
            type="submit"
            disabled={loading || !type}
            className="w-full py-4 bg-white text-[#0B0F1A] rounded-2xl text-[10pt] font-black flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Plus className="w-5 h-5" /> Log Activity</>}
          </button>
        </form>
      )}
    </div>
  );
}
