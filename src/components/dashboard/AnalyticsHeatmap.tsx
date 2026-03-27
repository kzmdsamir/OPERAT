'use client';

interface AnalyticsHeatmapProps {
  data: { date: string; count: number }[][];
}

export function AnalyticsHeatmap({ data }: AnalyticsHeatmapProps) {
  const getIntensityColor = (count: number) => {
    if (count === 0) return 'bg-white/5';
    if (count < 3) return 'bg-cyan-900/40 text-cyan-400';
    if (count < 6) return 'bg-cyan-700/60 text-cyan-100';
    return 'bg-cyan-400 text-[#0B0F1A]';
  };

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.06)] rounded-3xl p-6">
      <h2 className="text-[12pt] font-black text-white mb-6">Activity Heatmap (Last 4 Weeks)</h2>
      <div className="flex gap-2 justify-between">
        {data.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-2 flex-1">
            {week.map((day, di) => (
              <div 
                key={di}
                title={`${day.date}: ${day.count} activities`}
                className={`aspect-square rounded-md transition-all flex items-center justify-center text-[7pt] font-black cursor-help ${getIntensityColor(day.count)}`}
              >
                {day.count > 0 ? day.count : ''}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between text-[7pt] font-bold text-[rgba(230,237,243,0.2)] uppercase tracking-tight">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>
    </div>
  );
}
