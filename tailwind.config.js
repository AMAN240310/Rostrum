/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Sora", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      keyframes: {
        riseIn: {
          from: { opacity: 0, transform: "translateY(14px) scale(0.98)" },
          to: { opacity: 1, transform: "translateY(0) scale(1)" }
        },
        settlePop: {
          "0%": { transform: "scale(0.94)", filter: "blur(4px)" },
          "60%": { transform: "scale(1.02)", filter: "blur(0)" },
          "100%": { transform: "scale(1)" }
        },
        softPulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 var(--accent-glow)" },
          "50%": { boxShadow: "0 0 0 14px transparent" }
        }
      },
      animation: {
        riseIn: "riseIn 0.5s cubic-bezier(.19,1,.22,1) both",
        settlePop: "settlePop 0.45s cubic-bezier(.2,1.4,.4,1) both",
        softPulse: "softPulse 3.2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
