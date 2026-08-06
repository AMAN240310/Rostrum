import { useState } from "react";
import { ChevronLeft, ChevronDown } from "lucide-react";
import { CATEGORIES } from "../utils/datamuse";

export default function CategoryPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const current = CATEGORIES.find((c) => c.id === value) || CATEGORIES[0];

  function step() {
    const idx = CATEGORIES.findIndex((c) => c.id === value);
    onChange(CATEGORIES[(idx + 1) % CATEGORIES.length].id);
  }

  return (
    <div className="relative mb-8">
      <button
        onClick={() => setOpen((o) => !o)}
        className="glass-panel rounded-full px-5 py-3 flex items-center justify-between gap-3 w-64 transition-colors hover:brightness-110"
      >
        <span className="flex items-center gap-2">
          <ChevronLeft
            size={16}
            style={{ color: "var(--accent-from)" }}
            onClick={(e) => { e.stopPropagation(); step(); }}
          />
          <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>{current.label}</span>
        </span>
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} style={{ color: "var(--ink-mute)" }} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="glass-panel absolute top-full mt-2 left-1/2 -translate-x-1/2 z-40 w-64 max-h-72 overflow-y-auto rounded-2xl p-1.5 animate-riseIn">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => { onChange(c.id); setOpen(false); }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm transition-colors"
                style={{
                  color: c.id === value ? "var(--ink)" : "var(--ink-soft)",
                  background: c.id === value ? "rgba(255,255,255,0.08)" : "transparent"
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
