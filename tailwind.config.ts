import type { Config } from "tailwindcss"

// La familia de SynrgStudio comparte un grafito y cada herramienta trae un
// solo color de acento. El estudio es el marco neutro: tinta clara, sin color.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0c0c0d",
        panel: "#141415",
        "panel-2": "#1a1a1c",
        line: "#262628",
        "line-strong": "#38383b",
        ink: "#f3f3f1",
        body: "#cbcbcb",
        muted: "#a1a1a1",
        faint: "#808082",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Fallback Arial", "Fallback Roboto", "Fallback DejaVu", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Cascadia Code", "Consolas", "monospace"],
      },
      maxWidth: {
        page: "1240px",
      },
    },
  },
  plugins: [],
}

export default config
