'use client';

interface ProgressCardProps {
  label: string;
  current: number;
  target: number;
  color: string;
  unit?: string;
}

export function ProgressCard({ label, current, target, color, unit }: ProgressCardProps) {
  const pct = Math.min(100, target > 0 ? (current / target) * 100 : 0);

  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1.5">
        <span className="text-[8.5pt] font-medium text-[rgba(230,237,243,0.6)]">{label}</span>
        <span className="font-mono text-[8pt] font-semibold" style={{ color }}>
          {current}/{target}{unit ? ` ${unit}` : ''}
        </span>
      </div>
      <div className="h-[6px] bg-[rgba(230,237,243,0.06)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}, ${color}66)`,
          }}
        />
      </div>
    </div>
  );
}
