import { useEffect, useMemo, useState } from "react";
import { store } from "../lib/storage";
import { Entry } from "../types";
import { levelFromTotal, sumForDate, todayStr, total } from "../lib/stats";
import QuickAdd from "../components/QuickAdd";
import LevelRing from "../components/LevelRing";

function nid() { return Math.random().toString(36).slice(2,10); }

export default function Dashboard() {
  const [entries, setEntries] = useState<Entry[]>(store.getEntries());
  const today = todayStr();
  const todayTotal = useMemo(()=>sumForDate(entries, today), [entries, today]);
  const grandTotal = useMemo(()=>total(entries), [entries]);
  const lvl = levelFromTotal(grandTotal);

  function add(n: number) {
    const e: Entry = { id: nid(), date: today, count: n };
    store.addEntry(e);
    setEntries(store.getEntries());
    const el = document.getElementById("today-count");
    if (el) { el.animate([{transform:"scale(.96)"},{transform:"scale(1.06)"},{transform:"scale(1)"}], {duration:300}); }
  }

  useEffect(() => {
    const on = () => setEntries(store.getEntries());
    window.addEventListener("storage", on);
    return () => window.removeEventListener("storage", on);
  }, []);

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <section className="rounded-2xl bg-card/80 border border-white/10 p-6 flex items-center gap-6">
        <LevelRing pct={lvl.pct} label={`Level ${lvl.level}`} />
        <div className="flex-1">
          <h2 className="text-xl font-semibold">Today</h2>
          <div id="today-count" className="mt-1 text-5xl font-extrabold">{todayTotal}</div>
          <div className="mt-2 text-sm text-muted">
            {lvl.cur} / {lvl.need} XP to next level (total {grandTotal})
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/20 px-3 py-2">
            <span className="text-lg">🧘‍♂️</span>
            <span className="text-sm">Your hero grows with every push-up!</span>
          </div>
        </div>
      </section>

      <QuickAdd onAdd={add} />
      <Recent entries={entries} />
    </div>
  );
}

function Recent({ entries }: { entries: Entry[] }) {
  const last10 = [...entries].reverse().slice(0, 10);
  return (
    <section className="rounded-2xl bg-card/80 border border-white/10 p-4 sm:col-span-2">
      <h3 className="font-semibold mb-3">Recent entries</h3>
      {last10.length === 0 ? (
        <p className="text-muted text-sm">No entries yet. Add your first set!</p>
      ) : (
        <ul className="divide-y divide-white/5">
          {last10.map(e => (
            <li key={e.id} className="flex items-center justify-between py-2">
              <span className="text-sm text-muted">{e.date}</span>
              <span className="font-semibold">+{e.count}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
