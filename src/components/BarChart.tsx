type Point = { label: string; value: number };
export default function BarChart({ data, max }: { data: Point[]; max?: number }) {
  const peak = max ?? Math.max(5, ...data.map(d => d.value));
  return (
    <div className="w-full rounded-2xl bg-card/80 border border-white/10 p-4">
      <div className="grid grid-cols-7 sm:grid-cols-14 gap-2 items-end h-40">
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className="w-4 sm:w-5 rounded-md bg-gradient-to-t from-primary to-accent"
              style={{ height: `${(d.value/peak)*100}%` }}
              title={`${d.label}: ${d.value}`}
            />
            <span className="text-[10px] text-muted">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
