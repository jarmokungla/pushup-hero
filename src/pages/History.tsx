import { useMemo, useState } from "react";
import { store } from "../lib/storage";
import MonthCalendar from "../components/MonthCalendar";
import { sumForDate } from "../lib/stats";

export default function History() {
  const [month, setMonth] = useState(new Date());
  const entries = store.getEntries();
  const [selected, setSelected] = useState<string | null>(null);
  const dayTotal = useMemo(() => selected ? sumForDate(entries, selected) : 0, [entries, selected]);

  function shift(n: number) {
    const d = new Date(month);
    d.setMonth(d.getMonth() + n);
    setMonth(d);
  }

  const list = selected ? entries.filter(e => e.date === selected).reverse() : [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={() => shift(-1)} className="rounded-lg border border-white/10 px-3 py-2">Prev</button>
        <h2 className="font-semibold">
          {month.toLocaleString(undefined, { month: "long", year: "numeric" })}
        </h2>
        <button onClick={() => shift(1)} className="rounded-lg border border-white/10 px-3 py-2">Next</button>
      </div>

      <MonthCalendar
        entries={entries}
        month={month}
        onSelect={setSelected}
      />

      <div className="rounded-2xl bg-card/80 border border-white/10 p-4">
        <h3 className="font-semibold">Day details</h3>
        {selected ? (
          <>
            <p className="text-sm text-muted">Selected: {selected}</p>
            <p className="mt-1 text-lg font-semibold">Total: {dayTotal}</p>
            <ul className="mt-3 divide-y divide-white/5">
              {list.length === 0 ? (
                <li className="py-2 text-sm text-muted">No sets logged.</li>
              ) : list.map(e => (
                <li key={e.id} className="py-2 flex justify-between">
                  <span className="text-sm text-muted">{e.id.slice(0,6)}</span>
                  <span className="font-semibold">+{e.count}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm text-muted">Pick a day in the calendar.</p>
        )}
      </div>
    </div>
  );
}
