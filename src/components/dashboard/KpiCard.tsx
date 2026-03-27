'use client';

interface KpiCardProps {
  label: string;
  value: string | number;
  sub: string;
  trend: number;
  color: 'cyan' | 'purple' | 'green' | 'amber' | 'red';
  icon: React.ReactNode;
  delay?: number;
}

const colorMap = {
  cyan: { border: '#00E5FF', bg: 'rgba(0,229,255,0.1)', text: '#00E5FF' },
  purple: { border: '#7C3AED', bg: 'rgba(124,58,237,0.1)', text: '#7C3AED' },
  green: { border: '#10B981', bg: 'rgba(16,185,129,0.1)', text: '#10B981' },
  amber: { border: '#F59E0B', bg: 'rgba(245,158,11,0.1)', text: '#F59E0B' },
  red: { border: '#EF4444', bg: 'rgba(239,68,68,0.1)', text: '#EF4444' },
};

export function KpiCard({ label, value, sub, trend, color, icon, delay = 0 }: KpiCardProps) {
  const c = colorMap[color];
  const trendPositive = trend >= 0;

  return (
    <div
      className="animate-fade-in opacity-0"
      style={{
        animationDelay: `${delay}ms`,
        background: 'rgba(17,24,39,0.7)',
        border: '1px solid rgba(230,237,243,0.07)',
        borderTop: `2px solid ${c.border}`,
        borderRadius: '12px',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.02), transparent 50%)',
        pointerEvents: 'none',
      }} />
      <div className="flex justify-between items-start mb-3">
        <span className="text-[8pt] font-semibold text-[rgba(230,237,243,0.45)] uppercase tracking-wider">
          {label}
        </span>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: c.bg }}
        >
          {icon}
        </div>
      </div>
      <div
        className="text-[28pt] font-black font-mono leading-none mb-1"
        style={{ color: c.text }}
      >
        {value}
      </div>
      <div className="text-[7.5pt] text-[rgba(230,237,243,0.35)]">{sub}</div>
      <div className={`flex items-center gap-1 mt-2 text-[8pt] font-semibold ${trendPositive ? 'text-emerald-400' : 'text-red-400'}`}>
        {trendPositive ? '↑' : '↓'} {Math.abs(trend)} this week
      </div>
    </div>
  );
}
