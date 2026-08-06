import { X, Check } from "lucide-react";

const THEMES = [
  { id: "ember", label: "Ember Glass", swatch: "linear-gradient(135deg, #ff9142, #0a0a0a)" },
  { id: "aurora", label: "Aurora Mesh", swatch: "linear-gradient(135deg, #8c64ff, #46d2c8, #ff7878)" }
];

export default function SettingsPanel({ open, onClose, settings, onChange }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
      <div className="glass-panel rounded-3xl p-6 w-full max-w-sm flex flex-col gap-1 animate-riseIn">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display font-semibold text-xl" style={{ color: "var(--ink)" }}>Settings</h2>
          <button onClick={onClose} style={{ color: "var(--ink-mute)" }}><X size={18} /></button>
        </div>

        <div className="py-3 border-b" style={{ borderColor: "var(--panel-border)" }}>
          <div className="text-sm font-medium mb-3" style={{ color: "var(--ink)" }}>Theme</div>
          <div className="flex gap-3">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => onChange({ ...settings, theme: t.id })}
                className="flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl border transition-transform hover:-translate-y-0.5"
                style={{ borderColor: settings.theme === t.id ? "var(--accent-from)" : "var(--panel-border)" }}
              >
                <div className="w-full h-12 rounded-lg flex items-center justify-center relative" style={{ background: t.swatch }}>
                  {settings.theme === t.id && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg">
                      <Check size={18} color="#fff" />
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium" style={{ color: "var(--ink-soft)" }}>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <Row label="Sound effects" sub="Wheel ticks and landing chime">
          <Toggle on={settings.sound} onClick={() => onChange({ ...settings, sound: !settings.sound })} />
        </Row>

        <Row label="Reduce motion" sub="Minimize animation">
          <Toggle on={settings.reduceMotion} onClick={() => onChange({ ...settings, reduceMotion: !settings.reduceMotion })} />
        </Row>
      </div>
    </div>
  );
}

function Row({ label, sub, children }) {
  return (
    <div className="flex items-center justify-between py-3 border-b last:border-b-0" style={{ borderColor: "var(--panel-border)" }}>
      <div>
        <div className="text-sm font-medium" style={{ color: "var(--ink)" }}>{label}</div>
        {sub && <div className="text-xs mt-0.5" style={{ color: "var(--ink-mute)" }}>{sub}</div>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ on, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-11 h-6 rounded-full relative flex-none transition-colors"
      style={{ background: on ? "linear-gradient(135deg, var(--accent-from), var(--accent-to))" : "var(--panel-bg)", border: "1px solid var(--panel-border)" }}
    >
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full transition-all"
        style={{ left: on ? "20px" : "2px", background: on ? "#fff" : "var(--ink-mute)" }}
      />
    </button>
  );
}
