import { useEffect, useRef, useState } from "react";

/**
 * Hero word display. Driven by `spinToken` (increment to start a new
 * spin). Reads `pool`/`finalWord`/`ready` through refs on every tick so
 * the animation loop always sees current values, even though those
 * values can arrive asynchronously after the spin has already started.
 */
export default function TopicDisplay({ spinToken, pool, finalWord, ready, onSettle, playTick, playSelect, reduceMotion }) {
  const [display, setDisplay] = useState(null);
  const [phase, setPhase] = useState("idle"); // idle | spinning | settled

  const poolRef = useRef(pool);
  const readyRef = useRef(ready);
  const finalRef = useRef(finalWord);
  const timeoutRef = useRef(null);

  useEffect(() => { poolRef.current = pool && pool.length ? pool : ["Word"]; }, [pool]);
  useEffect(() => { readyRef.current = ready; }, [ready]);
  useEffect(() => { finalRef.current = finalWord; }, [finalWord]);

  useEffect(() => {
    if (!spinToken) return;
    setPhase("spinning");
    clearTimeout(timeoutRef.current);

    let elapsed = 0;
    let delay = reduceMotion ? 220 : 55;
    const minDuration = reduceMotion ? 220 : 1500;

    function tick() {
      const src = poolRef.current;
      setDisplay(src[Math.floor(Math.random() * src.length)]);
      playTick?.();

      elapsed += delay;
      delay = Math.min(delay * 1.1, 260);

      if (elapsed < minDuration || !readyRef.current) {
        timeoutRef.current = setTimeout(tick, delay);
      } else {
        setDisplay(finalRef.current);
        setPhase("settled");
        playSelect?.();
        onSettle?.();
      }
    }
    tick();
    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spinToken]);

  return (
    <div className="flex flex-col items-center gap-2 my-10 w-full">
      <span
        className="text-xs font-bold uppercase tracking-[0.2em]"
        style={{ color: "var(--accent-from)" }}
      >
        Your Topic
      </span>
      <h1
        className={`font-display font-semibold text-center leading-none px-4 py-2 w-full max-w-full overflow-hidden text-ellipsis
          text-[64px] md:text-[110px]
          ${phase === "spinning" ? "blur-[2px] opacity-85" : ""}
          ${phase === "settled" ? "animate-settlePop" : ""}`}
        style={{
          color: "var(--ink)",
          filter: "drop-shadow(0 4px 24px rgba(0,0,0,0.35))",
          transitionDuration: reduceMotion ? "0.01ms" : undefined
        }}
      >
        {display || "Press Spin"}
      </h1>
    </div>
  );
}
