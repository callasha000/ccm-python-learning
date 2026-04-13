type ProgressRingProps = {
  value: number;
  label: string;
};

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ProgressRing({ value, label }: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const offset = CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE;

  return (
    <div className="flex flex-col items-center gap-3" aria-label={label}>
      <svg viewBox="0 0 140 140" className="h-36 w-36">
        <circle
          cx="70"
          cy="70"
          r={RADIUS}
          fill="none"
          stroke="rgba(28, 107, 98, 0.12)"
          strokeWidth="12"
        />
        <circle
          cx="70"
          cy="70"
          r={RADIUS}
          fill="none"
          stroke="var(--accent-deep)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 70 70)"
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-[var(--ink)] font-display text-2xl"
        >
          {clamped}%
        </text>
      </svg>
      <p className="text-sm font-medium text-[var(--muted-ink)]">{label}</p>
    </div>
  );
}
