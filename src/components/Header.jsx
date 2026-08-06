export default function Header() {
  return (
    <header className="w-full max-w-xl text-center mb-8 animate-riseIn">
      <h1 className="font-display font-semibold text-4xl md:text-5xl tracking-tight" style={{ color: "var(--ink)" }}>
        Rostrum
      </h1>
      <p className="mt-2 text-sm" style={{ color: "var(--ink-soft)" }}>
        One word. Speak on it.
      </p>
    </header>
  );
}
