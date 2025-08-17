import { Entry, Reminder } from "../types";

const KEY = "pushup-hero-v1";

type Persisted = {
  entries: Entry[];
  reminders: Reminder[];
};

function read(): Persisted {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { entries: [], reminders: [] };
    return JSON.parse(raw) as Persisted;
  } catch {
    return { entries: [], reminders: [] };
  }
}

function write(next: Persisted) {
  localStorage.setItem(KEY, JSON.stringify(next));
}

export const store = {
  getAll: (): Persisted => read(),
  setAll: (data: Persisted) => write(data),

  getEntries: () => read().entries,
  addEntry: (e: Entry) => {
    const s = read();
    s.entries.push(e);
    write(s);
  },
  deleteEntry: (id: string) => {
    const s = read();
    s.entries = s.entries.filter(x => x.id !== id);
    write(s);
  },

  getReminders: () => read().reminders,
  upsertReminder: (r: Reminder) => {
    const s = read();
    const i = s.reminders.findIndex(x => x.id === r.id);
    if (i >= 0) s.reminders[i] = r; else s.reminders.push(r);
    write(s);
  },
  deleteReminder: (id: string) => {
    const s = read();
    s.reminders = s.reminders.filter(x => x.id !== id);
    write(s);
  }
};
