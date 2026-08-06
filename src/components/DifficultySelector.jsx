const DIFFICULTIES = [
  { id: "easy", label: "Easy", minutes: 1 },
  { id: "medium", label: "Medium", minutes: 2.5 },
  { id: "hard", label: "Hard", minutes: 5 }
];

export { DIFFICULTIES };

export default function DifficultySelector({ value, onChange }) {
  return (
    <div className="glass-panel rounded-full p-1 flex items-center gap-1 mb-6">
      {DIFFICULTIES.map((d) => {
        const active = d.id === value;
        return (
          <button
            key={d.id}
            onClick={() => onChange(d.id)}
            className="px-6 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200"
            style={
              active
                ? {
                    background: `linear-gradient(135deg, var(--accent-from), var(--accent-to))`,
                    color: "var(--accent-text)",
                    boxShadow: "0 0 15px var(--accent-glow)"
                  }
                : { color: "var(--ink-mute)" }
            }
          >
            {d.label}
          </button>
        );
      })}
    </div>
  );
}
