import { Entry } from "../types";
import { sumForDate } from "../lib/stats";

function ymd(d: Date) { return d.toISOString().slice(0,10); }

export default function MonthCalendar({
  entries, month, onSelect
}: {
  entries: Entry[];
  month: Date;
  onSelect: (ymd: string) => void;
}) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = new Date(first);
  start.setDate(first.getDate() - ((first.getDay()+6)%7)); // Monday start

  const cells: Date[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    cells.push(d);
  }

  return (
    <div className="rounded-2xl bg-card/80 border border-white/10 p-4">
      <div className="grid grid-cols-7 text-xs text-muted mb-2">
        {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((w)=>(
          <div key={w} className="text-center">{w}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {cells.map((d,i) => {
          const inMonth = d.getMonth() === month.getMonth();
          const k = ymd(d);
          const total = sumForDate(entries, k);
          return (
            <button
              key={i}
              onClick={() => onSelect(k)}
              className={
                "h-16 rounded-xl border p-2 text-left transition " +
                (inMonth ? "border-white/10 bg-black/20 hover:bg-black/30" : "border-white/5 bg-black/10 opacity-60")
              }
            >
              <div className="text-xs text-muted">{d.getDate()}</div>
              {total > 0 && (
                <div className="mt-1 inline-block rounded-md bg-primary/30 px-2 py-0.5 text-[10px]">
                  {total}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
