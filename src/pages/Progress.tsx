import BarChart from "../components/BarChart";
import { lastNDays, todayStr } from "../lib/stats";
import { store } from "../lib/storage";

function shortLabel(ymd: string) {
  const today = todayStr();
  if (ymd === today) return "Today";
  const d = new Date(ymd);
  return d.toLocaleDateString(undefined, { weekday: "short" });
}

export default function Progress() {
  const entries = store.getEntries();
  const d7 = lastNDays(entries, 7).map(d => ({ label: shortLabel(d.date), value: d.total }));
  const d30 = lastNDays(entries, 30).map(d => ({
    label: new Date(d.date).getDate().toString(),
    value: d.total
  }));

  return (
    <div className="grid gap-6">
      <section>
        <h3 className="font-semibold mb-2">Last 7 days</h3>
        <BarChart data={d7} />
      </section>
      <section>
        <h3 className="font-semibold mb-2">Last 30 days</h3>
        <BarChart data={d30} />
      </section>
    </div>
  );
}
