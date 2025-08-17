export type Entry = {
  id: string;
  date: string; // YYYY-MM-DD
  count: number;
};

export type Reminder = {
  id: string;
  time: string; // "08:00"
  enabled: boolean;
};
