import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#0B1220",
          50: "#1A2538",
          100: "#152033",
          200: "#111B2C",
          800: "#090E1A",
          900: "#0B1220",
        },
        deep: {
          DEFAULT: "#14243C",
          surface: "#101D32",
          card: "#14243C",
          border: "#1E3352",
          hover: "#1A2E4C",
        },
        electric: {
          DEFAULT: "#3987FF",
          hover: "#2A74E8",
          glow: "rgba(57, 135, 255, 0.25)",
        },
        biocyan: {
          DEFAULT: "#38D9E6",
          dark: "#20B2BE",
          glow: "rgba(56, 217, 230, 0.25)",
        },
        neural: {
          DEFAULT: "#9875FF",
          glow: "rgba(152, 117, 255, 0.25)",
        },
        mint: {
          DEFAULT: "#53D6A0",
          glow: "rgba(83, 214, 160, 0.25)",
        },
        softwhite: "#F2F6FC",
        slate: {
          DEFAULT: "#91A2B9",
          muted: "#6B7C93",
          light: "#CAD6E6",
        },
        gold: {
          DEFAULT: "#F4C66A",
          glow: "rgba(244, 198, 106, 0.3)",
        },
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 25px -5px rgba(56, 217, 230, 0.3)",
        "glow-blue": "0 0 25px -5px rgba(57, 135, 255, 0.3)",
        "glow-violet": "0 0 25px -5px rgba(152, 117, 255, 0.3)",
        "glow-gold": "0 0 25px -5px rgba(244, 198, 106, 0.35)",
        card: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
