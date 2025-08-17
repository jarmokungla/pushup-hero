import { useState } from "react";

export default function QuickAdd({ onAdd }: { onAdd: (n: number) => void }) {
  const [val, setVal] = useState(10);
  const presets = [5, 10, 15, 20, 25, 30];

  return (
    <div className="rounded-2xl bg-card/80 border border-white/10 p-4 sm:p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">Quick add</h3>
        <input
          type="number"
          className="w-20 rounded-lg bg-black/30 border border-white/10 px-3 py-2 text-right"
          value={val}
          onChange={(e) => setVal(parseInt(e.target.value || "0", 10))}
          min={1}
        />
      </div>
      <div className="mt-3 grid grid-cols-6 gap-2">
        {presets.map(n => (
          <button
            key={n}
            onClick={() => onAdd(n)}
            className="rounded-lg border border-primary/40 bg-primary/20 px-3 py-2 hover:bg-primary/30 active:scale-95 transition"
          >
            +{n}
          </button>
        ))}
        <button
          onClick={() => onAdd(Math.max(1, val))}
          className="col-span-2 rounded-lg bg-accent text-black font-semibold px-3 py-2 hover:opacity-90 active:scale-95 transition"
        >
          Add {Math.max(1, val)}
        </button>
      </div>
    </div>
  );
}
