export default function LevelRing({ pct, label }: { pct: number; label: string }) {
  const R = 56, STROKE = 10, C = 2 * Math.PI * R;
  const dash = Math.max(0.0001, C * Math.min(1, Math.max(0, pct)));
  return (
    <div className="relative w-36 h-36">
      <svg viewBox="0 0 140 140" className="w-full h-full">
        <circle cx="70" cy="70" r={R} stroke="rgba(255,255,255,.15)" strokeWidth={STROKE} fill="none" />
        <circle
          cx="70" cy="70" r={R} stroke="url(#g)" strokeWidth={STROKE} fill="none"
          strokeLinecap="round" strokeDasharray={`${dash} ${C - dash}`}
          transform="rotate(-90 70 70)"
        />
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-3xl font-bold">{Math.round(pct*100)}%</div>
          <div className="text-muted text-xs">{label}</div>
        </div>
      </div>
    </div>
  );
}
