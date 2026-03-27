'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export function CalendarCard() {
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const currentMonth = 'August 2024';
  
  // Static dates for demonstration as per reference
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);
  const startOffset = 4; // Starts on Thursday

  return (
    <div className="bg-[rgba(17,24,39,0.4)] border border-[rgba(230,237,243,0.05)] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-6">
        <button className="text-[rgba(230,237,243,0.3)] hover:text-white transition-colors">
          <ChevronLeft className="w-4.5 h-4.5" />
        </button>
        <span className="text-[10.5pt] font-black text-[#E6EDF3] tracking-tighter uppercase">{currentMonth}</span>
        <button className="text-[rgba(230,237,243,0.3)] hover:text-white transition-colors">
          <ChevronRight className="w-4.5 h-4.5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center">
        {days.map(day => (
          <div key={day} className="text-[7pt] font-bold text-[rgba(230,237,243,0.2)] uppercase tracking-widest">{day}</div>
        ))}
        
        {Array.from({ length: startOffset }).map((_, i) => (
          <div key={`offset-${i}`} />
        ))}
        
        {dates.map(date => {
          const isToday = date === 13;
          return (
            <div 
              key={date} 
              className={`text-[8.5pt] font-bold h-7.5 w-7.5 flex items-center justify-center rounded-lg transition-all cursor-pointer ${
                isToday 
                  ? 'bg-blue-600 text-white shadow-[0_4px_12px_rgba(37,99,235,0.4)] scale-110' 
                  : 'text-[rgba(230,237,243,0.6)] hover:bg-[rgba(255,255,255,0.05)] hover:text-white'
              }`}
            >
              {date}
            </div>
          );
        })}
      </div>
    </div>
  );
}
