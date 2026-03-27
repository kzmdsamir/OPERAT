'use client';

import { useState, useEffect, useCallback } from 'react';
import { MoreVertical, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { DailyBlock, WeeklySchedule } from '@/types';

export function TodayTask() {
  const [schedule, setSchedule] = useState<WeeklySchedule | null>(null);
  const [blocks, setBlocks] = useState<DailyBlock[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const today = new Date().getDay(); // 0 is Sunday, 1 is Monday...
      // Map JS day (0-Sun, 1-Mon, 2-Tue, 3-Wed, 4-Thu, 5-Fri, 6-Sat)
      // We want to match with day_of_week in DB (maybe 0 is Mon?) Let's check api.
      
      const [schedRes, blockRes] = await Promise.all([
        fetch('/api/weekly-schedule'),
        fetch('/api/daily-blocks')
      ]);
      
      const schedJson = await schedRes.json();
      const blockJson = await blockRes.json();

      if (schedJson.data) {
        // Adjust for JS getDay() vs DB index
        // If DB uses 0 for Monday, we need to map:
        // getDay: 0(S) 1(M) 2(T) 3(W) 4(T) 5(F) 6(S)
        // DB Focus:    0(M) 1(T) 2(W) 3(T) 4(F) 5(S) 6(S)
        const dbDay = today === 0 ? 6 : today - 1; 
        const todaySched = schedJson.data.find((s: WeeklySchedule) => s.day_of_week === dbDay);
        setSchedule(todaySched);
      }
      
      if (blockJson.data) {
        setBlocks(blockJson.data.sort((a: DailyBlock, b: DailyBlock) => a.sort_order - b.sort_order));
      }
    } catch (err) {
      console.error('Failed to fetch today tasks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-cyan-400" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-[11pt] font-black text-[#E6EDF3]">Daily Execution</h3>
          {schedule && (
            <p className="text-[7pt] font-bold text-cyan-400 uppercase tracking-widest mt-0.5">
              Focus: {schedule.focus_domain}
            </p>
          )}
        </div>
        <button className="text-[rgba(230,237,243,0.3)] hover:text-white transition-colors">
          <MoreVertical className="w-4.5 h-4.5" />
        </button>
      </div>

      <div className="space-y-2.5">
        {blocks.length > 0 ? (
          blocks.map((block) => (
            <div 
              key={block.id} 
              className="flex items-center gap-3.5 p-3 rounded-xl bg-[rgba(11,15,26,0.3)] border border-[rgba(230,237,243,0.05)] hover:border-cyan-400/20 transition-all group flex-wrap sm:flex-nowrap"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[11pt] font-black text-white shrink-0 shadow-lg"
                style={{ background: block.gradient }}
              >
                {block.intensity}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[9.5pt] font-bold text-[#E6EDF3] leading-tight truncate group-hover:text-cyan-400 transition-colors">
                  {block.activity}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[7pt] text-[rgba(230,237,243,0.3)] font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {block.start_time}
                  </span>
                </div>
              </div>
              <button className="text-[rgba(230,237,243,0.15)] hover:text-[#10B981] transition-colors ml-auto">
                <CheckCircle2 className="w-5 h-5" />
              </button>
            </div>
          ))
        ) : (
          <div className="py-8 text-center bg-white/5 rounded-2xl border border-dashed border-white/5">
            <p className="text-[8.5pt] text-white/30 font-bold uppercase tracking-widest">No schedule found</p>
            <p className="text-[7pt] text-white/20 mt-1">Set up your blueprint in Planner</p>
          </div>
        )}
      </div>
      
      {schedule?.deliverable && (
        <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-[#0B0F1A] to-[rgba(17,24,39,0.8)] border border-cyan-400/10">
          <h4 className="text-[7.5pt] font-black text-white/40 uppercase tracking-widest mb-1.5 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,229,255,0.6)]" /> Today's Deliverable
          </h4>
          <p className="text-[9pt] font-bold text-white leading-relaxed">
            {schedule.deliverable}
          </p>
        </div>
      )}
    </div>
  );
}
