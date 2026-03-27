'use client';

interface WeeklyBarChartProps {
  data: { day: string; count: number; date: string }[];
}

export function WeeklyBarChart({ data }: WeeklyBarChartProps) {
  const max = Math.max(...data.map(d => d.count), 1);
  const colors = ['#00E5FF', '#7C3AED', '#10B981', '#F59E0B', '#EC4899', '#06B6D4', '#8B5CF6'];
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex items-end gap-2 h-[160px] py-2.5">
      {data.map((d, i) => {
        const h = Math.max(4, (d.count / max) * 140);
        const isToday = d.date === today;
        return (
          <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
            <span className="font-mono text-[7.5pt] font-bold" style={{ color: colors[i] }}>
              {d.count}
            </span>
            <div
              className="w-full rounded-t-md transition-all duration-700"
              style={{
                height: `${h}px`,
                background: colors[i],
                boxShadow: isToday ? `0 0 12px ${colors[i]}60` : undefined,
              }}
            />
            <span
              className="text-[6.5pt] uppercase font-mono"
              style={{
                color: isToday ? colors[i] : 'rgba(230,237,243,0.3)',
                fontWeight: isToday ? 700 : 400,
              }}
            >
              {d.day}
            </span>
          </div>
        );
      })}
    </div>
  );
}
