module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./data/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        
        board: {
          950: "#050914",
          900: "#0A1120",
          800: "#0F1830",
          700: "#16213D",
          600: "#1F2D4D",
        },
        
        signal: {
          DEFAULT: "#3B82F6", 
          light: "#60A5FA",
        },
        trace: {
          DEFAULT: "#6366F1", 
          light: "#818CF8",
        },
        cyan: {
          DEFAULT: "#06B6D4", 
          light: "#22D3EE",
        },
        
        solder: {
          DEFAULT: "#F59E0B",
          light: "#FBBF24",
        },
        paper: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.15), transparent 60%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "trace-flow": "traceFlow 3s linear infinite",
        float: "float 6s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        traceFlow: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(59,130,246,0.5)",
        "glow-cyan": "0 0 40px -10px rgba(6,182,212,0.5)",
      },
    },
  },
  plugins: [],
};
