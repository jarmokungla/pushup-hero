import { useEffect, useState } from "react";
import { store } from "../lib/storage";
import { Reminder } from "../types";

function nid() { return Math.random().toString(36).slice(2,10); }

export default function Reminders() {
  const [list, setList] = useState<Reminder[]>(store.getReminders());
  const [time, setTime] = useState("08:00");

  useEffect(() => {
    const t = setInterval(() => {
      const now = new Date();
      const cur = now.toTimeString().slice(0,5);
      const active = store.getReminders().filter(r => r.enabled && r.time === cur);
      if (active.length) {
        if ("Notification" in window) {
          if (Notification.permission === "granted") {
            new Notification("Pushup time 💪", { body: "Drop and do a set!" });
          }
        }
        console.log("Reminder fired", cur);
      }
    }, 60 * 1000);
    return () => clearInterval(t);
  }, []);

  async function ensurePermission() {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      await Notification.requestPermission();
    }
  }

  function add() {
    const r: Reminder = { id: nid(), time, enabled: true };
    store.upsertReminder(r);
    setList(store.getReminders());
  }

  function toggle(id: string) {
    const r = list.find(x => x.id === id);
    if (!r) return;
    store.upsertReminder({ ...r, enabled: !r.enabled });
    setList(store.getReminders());
  }

  function remove(id: string) {
    store.deleteReminder(id);
    setList(store.getReminders());
  }

  return (
    <div className="max-w-2xl space-y-4">
      <div className="rounded-2xl bg-card/80 border border-white/10 p-4">
        <h2 className="font-semibold mb-2">Create reminder</h2>
        <div className="flex items-center gap-3">
          <input
            type="time"
            className="rounded-lg bg-black/30 border border-white/10 px-3 py-2"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <button onClick={add} className="rounded-lg bg-accent text-black font-semibold px-4 py-2">Add</button>
          <button onClick={ensurePermission} className="rounded-lg border border-white/10 px-4 py-2">
            Enable notifications
          </button>
        </div>
        <p className="mt-2 text-xs text-muted">
          Browser notifications require the page to be open. For true background reminders, add a Service Worker or native app alarm.
        </p>
      </div>

      <div className="rounded-2xl bg-card/80 border border-white/10 p-4">
        <h3 className="font-semibold mb-2">Your reminders</h3>
        {list.length === 0 ? (
          <p className="text-sm text-muted">No reminders yet.</p>
        ) : (
          <ul className="divide-y divide-white/5">
            {list.map(r => (
              <li key={r.id} className="flex items-center justify-between py-2">
                <span className="font-semibold">{r.time}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggle(r.id)}
                    className={"px-3 py-1 rounded-lg border " + (r.enabled ? "border-primary/50 bg-primary/20" : "border-white/10")}
                  >
                    {r.enabled ? "On" : "Off"}
                  </button>
                  <button onClick={() => remove(r.id)} className="px-3 py-1 rounded-lg border border-white/10">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
