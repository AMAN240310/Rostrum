import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

function formatClock(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function PrepTimer({ totalSeconds, onClose, onComplete, playChime }) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const [done, setDone] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(intervalRef.current);
          setDone(true);
          playChime?.();
          onComplete?.();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const frac = totalSeconds > 0 ? remaining / totalSeconds : 0;
  const circ = 2 * Math.PI * 90;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
      <div className="glass-panel rounded-3xl p-8 flex flex-col items-center gap-6 max-w-sm w-full relative animate-riseIn">
        <button onClick={onClose} className="absolute top-4 right-4" style={{ color: "var(--ink-mute)" }}>
          <X size={18} />
        </button>

        <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "var(--accent-from)" }}>
          {done ? "Time's up" : "Prep time"}
        </span>

        <div className="relative w-[200px] h-[200px] flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-[200px] h-[200px] -rotate-90">
            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
            <circle
              cx="100" cy="100" r="90" fill="none" strokeWidth="6" strokeLinecap="round"
              stroke="var(--accent-from)"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - frac)}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute font-mono text-4xl font-semibold" style={{ color: "var(--ink)" }}>
            {formatClock(remaining)}
          </div>
        </div>

        {done && (
          <p className="text-sm text-center" style={{ color: "var(--ink-soft)" }}>
            Ready when you are.
          </p>
        )}
      </div>
    </div>
  );
}
