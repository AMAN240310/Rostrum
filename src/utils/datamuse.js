/**
 * Single-word topic source, called directly from the browser.
 * Datamuse is free, keyless, and CORS-enabled for client-side use.
 * Falls back to a small local word list per category if the request
 * fails, times out, or gets rate-limited.
 */

export const CATEGORIES = [
  { id: "general", label: "General" },
  { id: "technology", label: "Technology" },
  { id: "ai", label: "Artificial Intelligence" },
  { id: "business", label: "Business" },
  { id: "science", label: "Science" },
  { id: "psychology", label: "Psychology" },
  { id: "history", label: "History" },
  { id: "economics", label: "Economics" },
  { id: "politics", label: "Politics" },
  { id: "health", label: "Health" },
  { id: "education", label: "Education" },
  { id: "philosophy", label: "Philosophy" },
  { id: "climate", label: "Climate" },
  { id: "startups", label: "Startups" }
];

const CATEGORY_ANCHORS = {
  general: ["life", "habit", "choice", "change"],
  technology: ["technology", "software", "internet", "device"],
  ai: ["intelligence", "algorithm", "automation", "robot"],
  business: ["business", "company", "strategy", "market"],
  science: ["science", "experiment", "discovery", "research"],
  psychology: ["mind", "behavior", "emotion", "memory"],
  history: ["history", "empire", "revolution", "civilization"],
  economics: ["economy", "trade", "inflation", "wealth"],
  politics: ["government", "policy", "election", "democracy"],
  health: ["health", "medicine", "hospital", "wellness"],
  education: ["school", "learning", "teacher", "student"],
  philosophy: ["truth", "ethics", "existence", "meaning"],
  climate: ["climate", "environment", "energy", "planet"],
  startups: ["startup", "founder", "growth", "venture"]
};

const FALLBACK_WORDS = {
  general: ["Routine", "Curiosity", "Patience", "Boredom", "Nostalgia"],
  technology: ["Privacy", "Automation", "Bandwidth", "Firmware", "Latency"],
  ai: ["Alignment", "Bias", "Reasoning", "Autonomy", "Hallucination"],
  business: ["Leverage", "Runway", "Pivot", "Burnout", "Equity"],
  science: ["Hypothesis", "Entropy", "Symbiosis", "Gravity", "Mutation"],
  psychology: ["Bias", "Empathy", "Denial", "Resilience", "Habit"],
  history: ["Empire", "Revolution", "Legacy", "Conquest", "Diplomacy"],
  economics: ["Inflation", "Scarcity", "Leverage", "Deficit", "Demand"],
  politics: ["Sovereignty", "Compromise", "Mandate", "Dissent", "Reform"],
  health: ["Burnout", "Prevention", "Triage", "Wellness", "Consent"],
  education: ["Curriculum", "Curiosity", "Mentorship", "Rigor", "Access"],
  philosophy: ["Identity", "Free Will", "Virtue", "Absurdity", "Paradox"],
  climate: ["Resilience", "Emissions", "Migration", "Adaptation", "Runoff"],
  startups: ["Runway", "Pivot", "Traction", "Bootstrapping", "Moat"]
};

// In-memory cache per browser tab; resets on reload.
const cache = new Map(); // anchor -> { words, fetchedAt }
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 min

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function fallbackPool(category) {
  return FALLBACK_WORDS[category] || FALLBACK_WORDS.general;
}

async function fetchRelatedWords(anchor) {
  const cached = cache.get(anchor);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.words;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);

  try {
    const url = `https://api.datamuse.com/words?rel_trg=${encodeURIComponent(anchor)}&max=50`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`Datamuse request failed (${res.status})`);

    const data = await res.json();
    const words = data
      .map((d) => d.word)
      .filter((w) => /^[a-zA-Z][a-zA-Z-]*$/.test(w)) // single clean words only
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1));

    if (words.length) cache.set(anchor, { words, fetchedAt: Date.now() });
    return words;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Returns { word, pool, source } — `pool` is the full related-word list
 * (useful for driving the spin-cycle animation), `word` is the chosen
 * landing word, `source` is "datamuse" or "fallback".
 */
export async function getTopicWord(category) {
  const anchors = CATEGORY_ANCHORS[category] || CATEGORY_ANCHORS.general;
  try {
    const anchor = pick(anchors);
    const words = await fetchRelatedWords(anchor);
    if (words.length) {
      return { word: pick(words), pool: words, source: "datamuse" };
    }
    throw new Error("Datamuse returned no usable words");
  } catch (err) {
    const fallback = fallbackPool(category);
    return { word: pick(fallback), pool: fallback, source: "fallback" };
  }
}
