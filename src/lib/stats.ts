import { Entry } from "../types";

export const todayStr = (d = new Date()) =>
  d.toISOString().slice(0,10);

export function sumForDate(entries: Entry[], ymd: string) {
  return entries.filter(e => e.date === ymd).reduce((a,b)=>a+b.count,0);
}

export function total(entries: Entry[]) {
  return entries.reduce((a,b)=>a+b.count,0);
}

// Leveling: +1 level each 100 push-ups
export function levelFromTotal(t: number) {
  const level = Math.floor(t / 100) + 1;
  const cur = t % 100;
  const pct = cur / 100;
  return { level, cur, need: 100, pct };
}

export function lastNDays(entries: Entry[], n: number) {
  const out: { date: string; total: number }[] = [];
  const now = new Date();
  for (let i = n-1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const ymd = todayStr(d);
    out.push({ date: ymd, total: sumForDate(entries, ymd) });
  }
  return out;
}
