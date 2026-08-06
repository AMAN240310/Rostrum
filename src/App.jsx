import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import DifficultySelector, { DIFFICULTIES } from "./components/DifficultySelector";
import CategoryPicker from "./components/CategoryPicker";
import TopicDisplay from "./components/TopicDisplay";
import ActionBar from "./components/ActionBar";
import PrepTimer from "./components/PrepTimer";
import SettingsPanel from "./components/SettingsPanel";
import { getTopicWord, fallbackPool } from "./utils/datamuse";
import { sfx, unlockAudio } from "./utils/sound";

export default function App() {
  const [difficulty, setDifficulty] = useState("easy"); // default: Easy
  const [category, setCategory] = useState("general");

  const [spinToken, setSpinToken] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [pool, setPool] = useState(fallbackPool("general"));
  const [word, setWord] = useState(null);
  const [ready, setReady] = useState(false);

  const [showTimer, setShowTimer] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({ theme: "ember", sound: true, reduceMotion: false });

  const unlockedRef = useRef(false);
  const diffMeta = DIFFICULTIES.find((d) => d.id === difficulty);

  // Unlock Web Audio on the very first tap/click anywhere — browsers
  // block sound until a real user gesture resumes the AudioContext.
  useEffect(() => {
    function unlock() {
      if (unlockedRef.current) return;
      unlockedRef.current = true;
      unlockAudio();
      window.removeEventListener("pointerdown", unlock);
    }
    window.addEventListener("pointerdown", unlock);
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("reduce-motion", settings.reduceMotion);
  }, [settings.reduceMotion]);

  // Theme vars (--bg-solid, --ink, etc.) are defined per data-theme value in
  // index.css. They must live on <html> (an ancestor of <body>), not on an
  // inner div — CSS custom properties only cascade down to descendants, so
  // a div-level attribute can style itself and its children but can never
  // reach back up to style <body>'s own background/text color.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", settings.theme);
  }, [settings.theme]);

  async function handleSpin() {
    setSpinning(true);
    setReady(false);
    setWord(null);

    getTopicWord(category).then((result) => {
      setPool(result.pool);
      setWord(result.word);
      setReady(true);
    }).catch(() => {
      const fb = fallbackPool(category);
      setPool(fb);
      setWord(fb[0]);
      setReady(true);
    });

    setSpinToken((t) => t + 1);
  }

  function handleSettle() {
    setSpinning(false);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative">
      <div className="grid-overlay" />
      <div className="grain-overlay" />

      <Header />

      <DifficultySelector value={difficulty} onChange={setDifficulty} />
      <CategoryPicker value={category} onChange={setCategory} />

      <TopicDisplay
        spinToken={spinToken}
        pool={pool}
        finalWord={word}
        ready={ready}
        onSettle={handleSettle}
        playTick={() => sfx.tick(settings.sound)}
        playSelect={() => sfx.select(settings.sound)}
        reduceMotion={settings.reduceMotion}
      />

      <ActionBar
        hasSpun={spinToken > 0}
        spinning={spinning}
        onSpin={handleSpin}
        onStartTimer={() => setShowTimer(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        minutes={diffMeta.minutes}
      />

      {showTimer && (
        <PrepTimer
          totalSeconds={Math.round(diffMeta.minutes * 60)}
          onClose={() => setShowTimer(false)}
          onComplete={() => {}}
          playChime={() => sfx.chime(settings.sound)}
        />
      )}

      <SettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onChange={setSettings}
      />
    </div>
  );
}
