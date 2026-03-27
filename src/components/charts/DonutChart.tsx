'use client';

interface DonutChartProps {
  data: { category: string; count: number; color: string }[];
}

export function DonutChart({ data }: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.count, 0) || 1;
  const r = 55, cx = 70, cy = 70, circ = 2 * Math.PI * r;
  let offset = -circ / 4;

  const labels: Record<string, string> = {
    product: 'Product',
    marketing: 'Marketing',
    portfolio: 'Portfolio',
    ai: 'AI Learning',
    revenue: 'Revenue',
  };

  return (
    <div className="flex items-center gap-6">
      <svg className="w-[140px] h-[140px] shrink-0" viewBox="0 0 140 140">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(230,237,243,0.05)" strokeWidth="18" />
        {data.map((d) => {
          const pct = d.count / total;
          const len = pct * circ;
          const path = (
            <circle
              key={d.category}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={d.color}
              strokeWidth="16"
              strokeDasharray={`${len} ${circ}`}
              strokeDashoffset={-offset}
              style={{ transition: 'all 0.8s ease' }}
            />
          );
          offset += len;
          return path;
        })}
      </svg>
      <div className="flex flex-col gap-1.5">
        {data.map(d => (
          <div key={d.category} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
            <span className="text-[8pt] text-[rgba(230,237,243,0.6)]">{labels[d.category] || d.category}</span>
            <span className="font-mono text-[8pt] font-bold ml-auto pl-4" style={{ color: d.color }}>
              {d.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
