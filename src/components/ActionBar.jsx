import { RotateCw, Timer, Settings } from "lucide-react";

export default function ActionBar({ hasSpun, spinning, onSpin, onStartTimer, onOpenSettings, minutes }) {
  const timerLabel = minutes < 1 ? `${Math.round(minutes * 60)} sec` : `${minutes} min`;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-2">
      <button
        onClick={onSpin}
        disabled={spinning}
        className="glass-panel flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold w-full sm:w-auto min-w-[160px] transition-all duration-300 hover:brightness-125 disabled:opacity-50"
        style={{ color: "var(--ink)" }}
      >
        <RotateCw size={16} className={spinning ? "animate-spin" : ""} />
        {hasSpun ? "Spin again" : "Spin"}
      </button>

      {hasSpun && (
        <button
          onClick={onStartTimer}
          className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold w-full sm:w-auto min-w-[200px] transition-all duration-300 hover:brightness-110"
          style={{ background: "var(--cta-bg)", color: "var(--cta-text)", boxShadow: "0 0 20px var(--cta-glow)" }}
        >
          <Timer size={16} />
          Start {timerLabel} timer
        </button>
      )}

      <button
        onClick={onOpenSettings}
        aria-label="Settings"
        className="glass-panel w-14 h-14 rounded-full flex items-center justify-center transition-colors hover:brightness-125 flex-none"
      >
        <Settings size={18} style={{ color: "var(--ink-soft)" }} />
      </button>
    </div>
  );
}
