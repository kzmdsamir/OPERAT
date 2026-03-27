'use client';

interface HeatmapProps {
  data: { date: string; count: number }[][];
}

export function HeatmapGrid({ data }: HeatmapProps) {
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weekLabels = ['W1', 'W2', 'W3', 'W4'];
  const colors = [
    'rgba(230,237,243,0.04)',
    'rgba(0,229,255,0.15)',
    'rgba(0,229,255,0.35)',
    'rgba(0,229,255,0.6)',
    '#00E5FF',
  ];
  const txtColors = [
    'rgba(230,237,243,0.2)',
    'rgba(0,229,255,0.7)',
    '#0B0F1A',
    '#0B0F1A',
    '#0B0F1A',
  ];
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex flex-col gap-[3px]">
      <div className="flex items-center gap-[6px]">
        <div className="w-[28px]" />
        <div className="flex gap-[3px] flex-1">
          {weekLabels.map(w => (
            <div key={w} className="flex-1 text-center text-[6.5pt] font-mono text-[rgba(0,229,255,0.3)] font-bold">
              {w}
            </div>
          ))}
        </div>
      </div>
      {dayNames.map((name, di) => (
        <div key={name} className="flex items-center gap-[6px]">
          <div className="font-mono text-[7pt] text-[rgba(230,237,243,0.25)] w-[28px] text-right shrink-0">
            {name}
          </div>
          <div className="flex gap-[3px] flex-1">
            {data.map((week, wi) => {
              const cell = week[di];
              const count = cell?.count || 0;
              const level = Math.min(4, Math.floor(count / 3));
              return (
                <div
                  key={`${wi}-${di}`}
                  className="flex-1 h-[22px] rounded-[4px] flex items-center justify-center text-[6.5pt] font-mono font-bold cursor-default transition-transform hover:scale-105"
                  style={{
                    background: colors[level],
                    color: txtColors[level],
                    border: cell?.date === today ? '1px solid #00E5FF' : undefined,
                  }}
                  title={`${cell?.date}: ${count} entries`}
                >
                  {count > 0 ? count : ''}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
